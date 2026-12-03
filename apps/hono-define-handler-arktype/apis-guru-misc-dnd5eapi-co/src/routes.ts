import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const APIReferenceSchema = type({
  'index?': type('string').describe('Resource index for shorthand searching.'),
  'name?': type('string').describe('Name of the referenced resource.'),
  'url?': type('string').describe('URL of the referenced resource.'),
}).describe('`APIReference`\n')

export type APIReference = typeof APIReferenceSchema.infer

export const APIReferenceListSchema = type({
  'count?': type('number').describe('Total number of resources available.'),
  'results?': type(APIReferenceSchema).array(),
}).describe('`APIReferenceList`\n')

export type APIReferenceList = typeof APIReferenceListSchema.infer

export const AbilityBonusSchema = type({
  'ability_score?': APIReferenceSchema,
  'bonus?': type('number').describe('Bonus amount for this ability score.'),
})

export type AbilityBonus = typeof AbilityBonusSchema.infer

export const ResourceDescriptionSchema = type({
  'desc?': type('string[]').describe('Description of the resource.'),
})

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const AbilityScoreSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'full_name?': type('string').describe('Full name of the ability score.'),
      'skills?': type(APIReferenceSchema)
        .array()
        .describe('List of skills that use this ability score.'),
    }),
  )
  .describe('`AbilityScore`\n')

export type AbilityScore = typeof AbilityScoreSchema.infer

export const AlignmentSchema = type(APIReferenceSchema)
  .and(
    type({
      'abbreviation?': type('string').describe('Abbreviation/initials/acronym for the alignment.'),
      'desc?': type('string').describe('Brief description of the resource.'),
    }),
  )
  .describe('`Alignment`\n')

export type Alignment = typeof AlignmentSchema.infer

export const AreaOfEffectSchema = type({
  'size?': 'number',
  'type?': "'sphere' | 'cone' | 'cylinder' | 'line' | 'cube'",
})

export type AreaOfEffect = typeof AreaOfEffectSchema.infer

export const CostSchema = type({
  'quantity?': type('number').describe('Numerical amount of coins.'),
  'unit?': type('string').describe('Unit of coinage.'),
}).describe('`Cost`\n')

export type Cost = typeof CostSchema.infer

export const ArmorSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'armor_category?': type('string').describe('The category of armor this falls into.'),
      'armor_class?': type({ '[string]': 'string' }).describe(
        'Details on how to calculate armor class.',
      ),
      'cost?': CostSchema,
      'equipment_category?': APIReferenceSchema,
      'stealth_disadvantage?': type('boolean').describe(
        'Whether the armor gives disadvantage for Stealth.',
      ),
      'str_minimum?': type('number').describe('Minimum STR required to use this armor.'),
      'weight?': type('number').describe('How much the equipment weighs.'),
    }),
  )
  .describe('`Armor`\n')

export type Armor = typeof ArmorSchema.infer

export const DamageSchema = type({
  'damage_dice?': 'string',
  'damage_type?': APIReferenceSchema,
}).describe('`Damage`\n')

export type Damage = typeof DamageSchema.infer

export const DCSchema = type({
  'dc_type?': APIReferenceSchema,
  'dc_value?': type('number').describe('Value to beat'),
  'success_type?': type('string').describe(
    'Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"',
  ),
}).describe('`DC`\n')

export type DC = typeof DCSchema.infer

export const ChoiceSchema = scope({
  APIReferenceSchema: APIReferenceSchema,
  DamageSchema: DamageSchema,
  DCSchema: DCSchema,
  OptionSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        {
                          'item?': 'APIReferenceSchema',
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                        },
                        '|',
                        {
                          'action_name?': ['string', '@', 'The name of the action.'],
                          'count?': [
                            'number',
                            '@',
                            'The number of times this action can be repeated if chosen.',
                          ],
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                          'type?': [
                            "'melee' | 'ranged' | 'ability' | 'magic'",
                            '@',
                            'For attack options that can be melee, ranged, abilities, or thrown.',
                          ],
                        },
                      ],
                      '|',
                      {
                        'items?': 'OptionSchema[]',
                        'option_type?': [
                          'string',
                          '@',
                          'Type of option; determines other attributes.',
                        ],
                      },
                    ],
                    '|',
                    {
                      'choice?': 'ChoiceSchema',
                      'option_type?': [
                        'string',
                        '@',
                        'Type of option; determines other attributes.',
                      ],
                    },
                  ],
                  '|',
                  {
                    'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                    'string?': ['string', '@', 'The string.'],
                  },
                ],
                '|',
                {
                  'alignments?': [
                    'APIReferenceSchema[]',
                    '@',
                    'A list of alignments of those who might follow the ideal.',
                  ],
                  'desc?': ['string', '@', 'A description of the ideal.'],
                  'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                },
              ],
              '|',
              {
                'count?': ['number', '@', 'Count'],
                'of?': 'APIReferenceSchema',
                'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
              },
            ],
            '|',
            {
              'ability_score?': 'APIReferenceSchema',
              'minimum_score?': [
                'number',
                '@',
                'The minimum score required to satisfy the prerequisite.',
              ],
              'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
            },
          ],
          '|',
          {
            'ability_score?': 'APIReferenceSchema',
            'bonus?': ['number', '@', 'The bonus being applied to the ability score'],
            'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
          },
        ],
        '|',
        {
          'damage?': ['DamageSchema[]', '@', 'Damage dealt by the breath attack, if any.'],
          'dc?': 'DCSchema',
          'name?': ['string', '@', 'Name of the breath'],
          'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
        },
      ],
      '|',
      {
        'damage_dice?': ['string', '@', 'Damage expressed in dice (e.g. "13d6").'],
        'damage_type?': 'APIReferenceSchema',
        'notes?': ['string', '@', 'Information regarding the damage.'],
        'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
      },
    ],
    '@',
    '`Option`\n',
  ],
  OptionSetSchema: [
    [
      [
        {
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
          'options_array?': ['OptionSchema[]', '@', 'Array of options to choose from.'],
        },
        '|',
        {
          'equipment_category?': 'APIReferenceSchema',
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        },
      ],
      '|',
      {
        'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        'resource_list?': ['string', '@', 'A reference (by URL) to a collection in the database.'],
      },
    ],
    '@',
    '`Option Set`\n',
  ],
  ChoiceSchema: [
    {
      'choose?': ['number', '@', 'Number of items to pick from the list.'],
      'desc?': ['string', '@', 'Description of the choice to be made.'],
      'from?': 'OptionSetSchema',
      'type?': ['string', '@', 'Type of the resources to choose from.'],
    },
    '@',
    '`Choice`\n',
  ],
}).export().ChoiceSchema

export type Choice = typeof ChoiceSchema.infer

export const OptionSetSchema = scope({
  APIReferenceSchema: APIReferenceSchema,
  DamageSchema: DamageSchema,
  DCSchema: DCSchema,
  OptionSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        {
                          'item?': 'APIReferenceSchema',
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                        },
                        '|',
                        {
                          'action_name?': ['string', '@', 'The name of the action.'],
                          'count?': [
                            'number',
                            '@',
                            'The number of times this action can be repeated if chosen.',
                          ],
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                          'type?': [
                            "'melee' | 'ranged' | 'ability' | 'magic'",
                            '@',
                            'For attack options that can be melee, ranged, abilities, or thrown.',
                          ],
                        },
                      ],
                      '|',
                      {
                        'items?': 'OptionSchema[]',
                        'option_type?': [
                          'string',
                          '@',
                          'Type of option; determines other attributes.',
                        ],
                      },
                    ],
                    '|',
                    {
                      'choice?': 'ChoiceSchema',
                      'option_type?': [
                        'string',
                        '@',
                        'Type of option; determines other attributes.',
                      ],
                    },
                  ],
                  '|',
                  {
                    'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                    'string?': ['string', '@', 'The string.'],
                  },
                ],
                '|',
                {
                  'alignments?': [
                    'APIReferenceSchema[]',
                    '@',
                    'A list of alignments of those who might follow the ideal.',
                  ],
                  'desc?': ['string', '@', 'A description of the ideal.'],
                  'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                },
              ],
              '|',
              {
                'count?': ['number', '@', 'Count'],
                'of?': 'APIReferenceSchema',
                'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
              },
            ],
            '|',
            {
              'ability_score?': 'APIReferenceSchema',
              'minimum_score?': [
                'number',
                '@',
                'The minimum score required to satisfy the prerequisite.',
              ],
              'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
            },
          ],
          '|',
          {
            'ability_score?': 'APIReferenceSchema',
            'bonus?': ['number', '@', 'The bonus being applied to the ability score'],
            'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
          },
        ],
        '|',
        {
          'damage?': ['DamageSchema[]', '@', 'Damage dealt by the breath attack, if any.'],
          'dc?': 'DCSchema',
          'name?': ['string', '@', 'Name of the breath'],
          'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
        },
      ],
      '|',
      {
        'damage_dice?': ['string', '@', 'Damage expressed in dice (e.g. "13d6").'],
        'damage_type?': 'APIReferenceSchema',
        'notes?': ['string', '@', 'Information regarding the damage.'],
        'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
      },
    ],
    '@',
    '`Option`\n',
  ],
  OptionSetSchema: [
    [
      [
        {
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
          'options_array?': ['OptionSchema[]', '@', 'Array of options to choose from.'],
        },
        '|',
        {
          'equipment_category?': 'APIReferenceSchema',
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        },
      ],
      '|',
      {
        'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        'resource_list?': ['string', '@', 'A reference (by URL) to a collection in the database.'],
      },
    ],
    '@',
    '`Option Set`\n',
  ],
  ChoiceSchema: [
    {
      'choose?': ['number', '@', 'Number of items to pick from the list.'],
      'desc?': ['string', '@', 'Description of the choice to be made.'],
      'from?': 'OptionSetSchema',
      'type?': ['string', '@', 'Type of the resources to choose from.'],
    },
    '@',
    '`Choice`\n',
  ],
}).export().OptionSetSchema

export type OptionSet = typeof OptionSetSchema.infer

export const OptionSchema = scope({
  APIReferenceSchema: APIReferenceSchema,
  DamageSchema: DamageSchema,
  DCSchema: DCSchema,
  OptionSchema: [
    [
      [
        [
          [
            [
              [
                [
                  [
                    [
                      [
                        {
                          'item?': 'APIReferenceSchema',
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                        },
                        '|',
                        {
                          'action_name?': ['string', '@', 'The name of the action.'],
                          'count?': [
                            'number',
                            '@',
                            'The number of times this action can be repeated if chosen.',
                          ],
                          'option_type?': [
                            'string',
                            '@',
                            'Type of option; determines other attributes.',
                          ],
                          'type?': [
                            "'melee' | 'ranged' | 'ability' | 'magic'",
                            '@',
                            'For attack options that can be melee, ranged, abilities, or thrown.',
                          ],
                        },
                      ],
                      '|',
                      {
                        'items?': 'OptionSchema[]',
                        'option_type?': [
                          'string',
                          '@',
                          'Type of option; determines other attributes.',
                        ],
                      },
                    ],
                    '|',
                    {
                      'choice?': 'ChoiceSchema',
                      'option_type?': [
                        'string',
                        '@',
                        'Type of option; determines other attributes.',
                      ],
                    },
                  ],
                  '|',
                  {
                    'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                    'string?': ['string', '@', 'The string.'],
                  },
                ],
                '|',
                {
                  'alignments?': [
                    'APIReferenceSchema[]',
                    '@',
                    'A list of alignments of those who might follow the ideal.',
                  ],
                  'desc?': ['string', '@', 'A description of the ideal.'],
                  'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
                },
              ],
              '|',
              {
                'count?': ['number', '@', 'Count'],
                'of?': 'APIReferenceSchema',
                'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
              },
            ],
            '|',
            {
              'ability_score?': 'APIReferenceSchema',
              'minimum_score?': [
                'number',
                '@',
                'The minimum score required to satisfy the prerequisite.',
              ],
              'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
            },
          ],
          '|',
          {
            'ability_score?': 'APIReferenceSchema',
            'bonus?': ['number', '@', 'The bonus being applied to the ability score'],
            'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
          },
        ],
        '|',
        {
          'damage?': ['DamageSchema[]', '@', 'Damage dealt by the breath attack, if any.'],
          'dc?': 'DCSchema',
          'name?': ['string', '@', 'Name of the breath'],
          'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
        },
      ],
      '|',
      {
        'damage_dice?': ['string', '@', 'Damage expressed in dice (e.g. "13d6").'],
        'damage_type?': 'APIReferenceSchema',
        'notes?': ['string', '@', 'Information regarding the damage.'],
        'option_type?': ['string', '@', 'Type of option; determines other attributes.'],
      },
    ],
    '@',
    '`Option`\n',
  ],
  OptionSetSchema: [
    [
      [
        {
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
          'options_array?': ['OptionSchema[]', '@', 'Array of options to choose from.'],
        },
        '|',
        {
          'equipment_category?': 'APIReferenceSchema',
          'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        },
      ],
      '|',
      {
        'option_set_type?': ['string', '@', 'Type of option set; determines other attributes.'],
        'resource_list?': ['string', '@', 'A reference (by URL) to a collection in the database.'],
      },
    ],
    '@',
    '`Option Set`\n',
  ],
  ChoiceSchema: [
    {
      'choose?': ['number', '@', 'Number of items to pick from the list.'],
      'desc?': ['string', '@', 'Description of the choice to be made.'],
      'from?': 'OptionSetSchema',
      'type?': ['string', '@', 'Type of the resources to choose from.'],
    },
    '@',
    '`Choice`\n',
  ],
}).export().OptionSchema

export type Option = typeof OptionSchema.infer

export const BackgroundSchema = type(APIReferenceSchema)
  .and(
    type({
      'bonds?': ChoiceSchema,
      'feature?': type({ 'desc?': 'string[]', 'name?': 'string' }).describe(
        'Special feature granted to new characters of this background.',
      ),
      'flaws?': ChoiceSchema,
      'ideals?': ChoiceSchema,
      'language_options?': ChoiceSchema,
      'personality_traits?': type({}).describe('Choice of personality traits for this background.'),
      'starting_equipment?': type(APIReferenceSchema)
        .array()
        .describe('Starting equipment for all new characters of this background.'),
      'starting_equipment_options?': ChoiceSchema,
      'starting_proficiencies?': type(APIReferenceSchema)
        .array()
        .describe('Starting proficiencies for all new characters of this background.'),
    }),
  )
  .describe('`Background`\n')

export type Background = typeof BackgroundSchema.infer

export const PrerequisiteSchema = type({
  'ability_score?': APIReferenceSchema,
  'minimum_score?': type('number').describe('Minimum score to meet the prerequisite.'),
}).describe('`Prerequisite`\n')

export type Prerequisite = typeof PrerequisiteSchema.infer

export const MulticlassingSchema = type({
  'prerequisite_options?': type(ChoiceSchema)
    .array()
    .describe('List of choices of prerequisites to meet for.'),
  'prerequisites?': type(PrerequisiteSchema)
    .array()
    .describe('List of prerequisites that must be met.'),
  'proficiencies?': type(APIReferenceSchema)
    .array()
    .describe('List of proficiencies available when multiclassing.'),
  'proficiency_choices?': type(ChoiceSchema)
    .array()
    .describe('List of choices of proficiencies that are given when multiclassing.'),
}).describe('`Multiclassing`\n')

export type Multiclassing = typeof MulticlassingSchema.infer

export const SpellcastingSchema = type({
  'info?': type(
    type({
      'desc?': type('string[]').describe('Feature description.'),
      'name?': type('string').describe('Feature name.'),
    }),
  )
    .array()
    .describe("Descriptions of the class' ability to cast spells."),
  'level?': type('number').describe(
    'Level at which the class can start using its spellcasting abilities.',
  ),
  'spellcasting_ability?': APIReferenceSchema.describe(
    'Reference to the `AbilityScore` used for spellcasting by the class.',
  ),
}).describe('`Spellcasting`\n')

export type Spellcasting = typeof SpellcastingSchema.infer

export const ClassSchema = type(APIReferenceSchema)
  .and(
    type({
      'class_levels?': type('string').describe('URL of the level resource for the class.'),
      'hit_die?': type('number').describe('Hit die of the class. (ex: 12 == 1d12).'),
      'multi_classing?': MulticlassingSchema,
      'proficiencies?': type(APIReferenceSchema)
        .array()
        .describe('List of starting proficiencies for all new characters of this class.'),
      'proficiency_choices?': type(ChoiceSchema)
        .array()
        .describe('List of choices of starting proficiencies.'),
      'saving_throws?': type(APIReferenceSchema)
        .array()
        .describe('Saving throws the class is proficient in.'),
      'spellcasting?': SpellcastingSchema,
      'spells?': type('string').describe('URL of the spell resource list for the class.'),
      'starting_equipment?': type(type({ 'equipment?': APIReferenceSchema, 'quantity?': 'number' }))
        .array()
        .describe('List of equipment and their quantities all players of the class start with.'),
      'starting_equipment_options?': type(ChoiceSchema)
        .array()
        .describe('List of choices of starting equipment.'),
      'subclasses?': type(APIReferenceSchema)
        .array()
        .describe('List of all possible subclasses this class can specialize in.'),
    }),
  )
  .describe('`Class`\n')

export type Class = typeof ClassSchema.infer

export const ClassLevelSchema = type({
  'ability_score_bonuses?': type('number').describe(
    'Total number of ability score bonuses gained, added from previous levels.',
  ),
  'class_specific?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'brutal_critical_dice?': 'number',
                          'rage_count?': 'number',
                          'rage_damage_bonus?': 'number',
                        }).describe('Barbarian Class Specific Features'),
                      ).or(
                        type({
                          'bardic_inspiration_dice?': 'number',
                          'magical_secrets_max_5?': 'number',
                          'magical_secrets_max_7?': 'number',
                          'magical_secrets_max_9?': 'number',
                          'song_of_rest_die?': 'number',
                        }).describe('Bard Class Specific Features'),
                      ),
                    ).or(
                      type({
                        'channel_divinity_charges?': 'number',
                        'destroy_undead_cr?': 'number',
                      }).describe('Cleric Class Specific Features'),
                    ),
                  ).or(
                    type({
                      'wild_shape_fly?': 'boolean',
                      'wild_shape_max_cr?': 'number',
                      'wild_shape_swim?': 'boolean',
                    }).describe('Druid Class Specific Features'),
                  ),
                ).or(
                  type({
                    'action_surges?': 'number',
                    'extra_attacks?': 'number',
                    'indomitable_uses?': 'number',
                  }).describe('Fighter Class Specific Features'),
                ),
              ).or(
                type({
                  'ki_points?': 'number',
                  'martial_arts?': type({ 'dice_count?': 'number', 'dice_value?': 'number' }),
                  'unarmored_movement?': 'number',
                }).describe('Monk Class Specific Features'),
              ),
            ).or(type({ 'aura_range?': 'number' }).describe('Paladin Class Specific Features')),
          ).or(
            type({ 'favored_enemies?': 'number', 'favored_terrain?': 'number' }).describe(
              'Bard Ranger Specific Features',
            ),
          ),
        ).or(
          type({
            'sneak_attack?': type({ 'dice_count?': 'number', 'dice_value?': 'number' }),
          }).describe('Bard Rogue Specific Features'),
        ),
      ).or(
        type({
          'creating_spell_slots?': type(
            type({ 'sorcery_point_cost?': 'number', 'spell_slot_level?': 'number' }),
          ).array(),
          'metamagic_known?': 'number',
          'sorcery_points?': 'number',
        }).describe('Bard Sorcerer Specific Features'),
      ),
    ).or(
      type({
        'invocations_known?': 'number',
        'mystic_arcanum_level_6?': 'number',
        'mystic_arcanum_level_7?': 'number',
        'mystic_arcanum_level_8?': 'number',
        'mystic_arcanum_level_9?': 'number',
      }).describe('Bard Warlock Specific Features'),
    ),
  )
    .or(type({ 'arcane_recover_levels?': 'number' }).describe('Wizard Class Specific Features'))
    .describe(
      'Class specific information such as dice values for bard songs and number of warlock invocations.',
    ),
  'features?': type(APIReferenceSchema)
    .array()
    .describe('Features automatically gained at this level.'),
  'index?': type('string').describe('Resource index for shorthand searching.'),
  'level?': type('number').describe('The number value for the current level object.'),
  'prof_bonus?': type('number').describe(
    'Proficiency bonus for this class at the specified level.',
  ),
  'spellcasting?': type({
    'cantrips_known?': 'number',
    'spell_slots_level_1?': 'number',
    'spell_slots_level_2?': 'number',
    'spell_slots_level_3?': 'number',
    'spell_slots_level_4?': 'number',
    'spell_slots_level_5?': 'number',
    'spell_slots_level_6?': 'number',
    'spell_slots_level_7?': 'number',
    'spell_slots_level_8?': 'number',
    'spell_slots_level_9?': 'number',
    'spells_known?': 'number',
  }).describe('Summary of spells known at this level.'),
  'url?': type('string').describe('URL of the referenced resource.'),
}).describe('`ClassLevel`\n')

export type ClassLevel = typeof ClassLevelSchema.infer

export const ConditionSchema = type(APIReferenceSchema)
  .and(ResourceDescriptionSchema)
  .describe('`Condition`\n')

export type Condition = typeof ConditionSchema.infer

export const DamageAtCharacterLevelSchema = type({
  'damage_at_character_level?': 'unknown',
  'damage_type?': APIReferenceSchema,
}).describe("'Spell Damage'\n")

export type DamageAtCharacterLevel = typeof DamageAtCharacterLevelSchema.infer

export const DamageAtSlotLevelSchema = type({
  'damage_at_slot_level?': 'unknown',
  'damage_type?': APIReferenceSchema,
}).describe("'Spell Damage'\n")

export type DamageAtSlotLevel = typeof DamageAtSlotLevelSchema.infer

export const DamageTypeSchema = type(APIReferenceSchema)
  .and(ResourceDescriptionSchema)
  .describe('`DamageType`\n')

export type DamageType = typeof DamageTypeSchema.infer

export const WeaponSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'category_range?': type('string').describe(
        'A combination of weapon_category and weapon_range.',
      ),
      'cost?': CostSchema,
      'damage?': DamageSchema,
      'equipment_category?': APIReferenceSchema,
      'properties?': type(APIReferenceSchema)
        .array()
        .describe('A list of the properties this weapon has.'),
      'range?': type({
        'long?': type('number').describe("The weapon's long range in feet."),
        'normal?': type('number').describe("The weapon's normal range in feet."),
      }),
      'two_handed_damage?': DamageSchema,
      'weapon_category?': type('string').describe('The category of weapon this falls into.'),
      'weapon_range?': type('string').describe('Whether this is a Melee or Ranged weapon.'),
      'weight?': type('number').describe('How much the equipment weighs.'),
    }),
  )
  .describe('`Weapon`\n')

export type Weapon = typeof WeaponSchema.infer

export const GearSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'cost?': CostSchema,
      'equipment_category?': APIReferenceSchema,
      'gear_category?': APIReferenceSchema,
      'weight?': type('number').describe('How much the equipment weighs.'),
    }),
  )
  .describe('`Gear`\n')

export type Gear = typeof GearSchema.infer

export const EquipmentPackSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'contents?': type(APIReferenceSchema)
        .array()
        .describe('The list of adventuring gear in the pack.'),
      'cost?': CostSchema,
      'equipment_category?': APIReferenceSchema,
      'gear_category?': APIReferenceSchema,
    }),
  )
  .describe('`EquipmentPack`\n')

export type EquipmentPack = typeof EquipmentPackSchema.infer

export const EquipmentSchema = type(type(type(WeaponSchema).or(ArmorSchema)).or(GearSchema))
  .or(EquipmentPackSchema)
  .describe('`Equipment`\n')

export type Equipment = typeof EquipmentSchema.infer

export const EquipmentCategorySchema = type(APIReferenceSchema)
  .and(
    type({
      'equipment?': type(APIReferenceSchema)
        .array()
        .describe('A list of the equipment that falls into this category.'),
    }),
  )
  .describe('`EquipmentCategory`\n')

export type EquipmentCategory = typeof EquipmentCategorySchema.infer

export const FeatSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'prerequisites?': type(PrerequisiteSchema)
        .array()
        .describe('An object of APIReferences to ability scores and minimum scores.'),
    }),
  )
  .describe('`Feat`\n')

export type Feat = typeof FeatSchema.infer

export const FeatureSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'class?': APIReferenceSchema,
      'feature_specific?': type('unknown').describe('Information specific to this feature.'),
      'level?': type('number').describe('The level this feature is gained.'),
      'parent?': APIReferenceSchema,
      'prerequisites?': type(
        type(
          type(type({ 'level?': 'number', 'type?': 'string' })).or(
            type({ 'feature?': 'string', 'type?': 'string' }),
          ),
        ).or(type({ 'spell?': 'string', 'type?': 'string' })),
      )
        .array()
        .describe('The prerequisites for this feature.'),
      'subclass?': APIReferenceSchema,
    }),
  )
  .describe('`Feature`\n')

export type Feature = typeof FeatureSchema.infer

export const LanguageSchema = type(APIReferenceSchema)
  .and(
    type({
      'desc?': type('string').describe('Brief description of the language.'),
      'script?': type('string').describe('Script used for writing in the language.'),
      'type?': "'Standard' | 'Exotic'",
      'typical_speakers?': type('string[]').describe(
        'List of races that tend to speak the language.',
      ),
    }),
  )
  .describe('`Language`\n')

export type Language = typeof LanguageSchema.infer

export const MagicItemSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'equipment_category?': APIReferenceSchema,
      'rarity?': type({
        'name?': type(
          "'Varies' | 'Common' | 'Uncommon' | 'Rare' | 'Very Rare' | 'Legendary' | 'Artifact'",
        ).describe('The rarity of the item.'),
      }),
      'variant?': type('boolean').describe('Whether this is a variant or not'),
      'variants?': type(APIReferenceSchema).array(),
    }),
  )
  .describe('`MagicItem`\n')

export type MagicItem = typeof MagicItemSchema.infer

export const MagicSchoolSchema = type(APIReferenceSchema)
  .and(type({ 'desc?': type('string').describe('Brief description of the resource.') }))
  .describe('`MagicSchool`\n')

export type MagicSchool = typeof MagicSchoolSchema.infer

export const MonsterSchema = type(
  type(type(APIReferenceSchema).and(ResourceDescriptionSchema)).and(
    type({
      'charisma?': type('number').describe("A monster's ability to charm or intimidate a player."),
      'constitution?': type('number').describe('How sturdy a monster is."'),
      'dexterity?': type('number').describe("The monster's ability for swift movement or stealth"),
      'intelligence?': type('number').describe("The monster's ability to outsmart a player."),
      'strength?': type('number').describe('How hard a monster can hit a player.'),
      'wisdom?': type('number').describe("A monster's ability to ascertain the player's plan."),
    }),
  ),
)
  .and(
    type({
      'actions?': type(
        type({
          'action_options?': ChoiceSchema,
          'actions?': type(
            type({
              'action_name?': 'string',
              'count?': 'number',
              'type?': "'melee' | 'ranged' | 'ability' | 'magic'",
            }),
          ).array(),
          'attack_bonus?': 'number',
          'attacks?': type(
            type({
              'damage?':
                Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
              'dc?': DCSchema,
              'name?': 'string',
            }),
          ).array(),
          'damage?': type(
            type({
              'damage_dice?': type('string').and(/^\d+d\d+(\+\d+)?$/),
              'damage_type?': APIReferenceSchema,
            }).describe('Damage type and dice associated with a particular attack.'),
          ).array(),
          'dc?': DCSchema,
          'desc?': 'string',
          'multiattack_type?': 'string',
          'name?': 'string',
          'options?': ChoiceSchema,
        }).describe(
          'Action available to a `Monster` in addition to the standard creature actions.',
        ),
      )
        .array()
        .describe('A list of actions that are available to the monster to take during combat.'),
      'alignments?': type(
        "'chaotic neutral' | 'chaotic evil' | 'chaotic good' | 'lawful neutral' | 'lawful evil' | 'lawful good' | 'neutral' | 'neutral evil' | 'neutral good' | 'any alignment' | 'unaligned'",
      ).describe("A creature's general moral and personal attitudes."),
      'armor_class?': type(
        type(
          type(
            type(
              type(type({ 'desc?': 'string', 'type?': "'dex'", 'value?': 'number' })).or(
                type({ 'desc?': 'string', 'type?': "'natural'", 'value?': 'number' }),
              ),
            ).or(
              type({
                'armor?': type(APIReferenceSchema).array(),
                'desc?': 'string',
                'type?': "'armor'",
                'value?': 'number',
              }),
            ),
          ).or(
            type({
              'desc?': 'string',
              'spell?': APIReferenceSchema,
              'type?': "'spell'",
              'value?': 'number',
            }),
          ),
        )
          .or(
            type({
              'condition?': APIReferenceSchema,
              'desc?': 'string',
              'type?': "'condition'",
              'value?': 'number',
            }),
          )
          .describe('The armor class of a monster.'),
      )
        .array()
        .describe('The difficulty for a player to successfully deal damage to a monster.'),
      'challenge_rating?': type('number >= 0 & number <= 21').describe(
        "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
      ),
      'condition_immunities?': type(APIReferenceSchema)
        .array()
        .describe('A list of conditions that a monster is immune to.'),
      'damage_immunities?': type('string[]').describe(
        'A list of damage types that a monster will take double damage from.',
      ),
      'damage_resistances?': type('string[]').describe(
        'A list of damage types that a monster will take half damage from.',
      ),
      'damage_vulnerabilities?': type('string[]').describe(
        'A list of damage types that a monster will take double damage from.',
      ),
      'forms?': type(APIReferenceSchema)
        .array()
        .describe(
          'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
        ),
      'hit_dice?': type('string').describe(
        'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
      ),
      'hit_points?': type('number').describe(
        'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
      ),
      'hit_points_roll?': type('string').describe(
        "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
      ),
      'image?': type('string').describe('The image url of the monster.'),
      'languages?': type('string').describe('The languages a monster is able to speak.'),
      'legendary_actions?': type('unknown[]').describe(
        'A list of legendary actions that are available to the monster to take during combat.',
      ),
      'proficiencies?': type(type({ 'proficiency?': APIReferenceSchema, 'value?': 'number' }))
        .array()
        .describe('A list of proficiencies of a monster.'),
      'reactions?': type('unknown[]').describe(
        'A list of reactions that is available to the monster to take during combat.',
      ),
      'senses?': type({
        'blindsight?': type('string').describe(
          'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
        ),
        'darkvision?': type('string').describe(
          'A monster with darkvision can see in the dark within a specific radius.',
        ),
        'passive_perception?': type('number').describe(
          "The monster's passive perception (wisdom) score.",
        ),
        'tremorsense?': type('string').describe(
          'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
        ),
        'truesight?': type('string').describe(
          'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
        ),
      }).describe(
        'Monsters typically have a passive perception but they might also have other senses to detect players.',
      ),
      'size?': type("'Tiny' | 'Small' | 'Medium' | 'Large' | 'Huge' | 'Gargantuan'").describe(
        'The size of the monster ranging from Tiny to Gargantuan."',
      ),
      'special_abilities?': type(
        type({
          'attack_bonus?': 'number',
          'damage?': type(
            Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
          ).array(),
          'dc?': DCSchema,
          'desc?': 'string',
          'name?': 'string',
          'spellcasting?': type({
            'ability?': APIReferenceSchema,
            'components_required?': 'string[]',
            'dc?': 'number',
            'modifier?': 'number',
            'school?': 'string',
            'slots?': type({ '[string]': 'number' }),
            'spells?': type(
              type({
                'level?': 'number',
                'name?': 'string',
                'url?': 'string',
                'usage?':
                  Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesSpecialAbilitiesItemsPropertiesUsage,
              }),
            ).array(),
          }),
          'usage?': type({
            'rest_types?': 'string[]',
            'times?': 'number',
            'type?': "'at will' | 'per day' | 'recharge after rest' | 'recharge on roll'",
          }),
        }),
      )
        .array()
        .describe("A list of the monster's special abilities."),
      'speed?': type({
        'burrow?': type('string').describe(
          'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
        ),
        'climb?': type('string').describe(
          'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
        ),
        'fly?': type('string').describe(
          'A monster that has a flying speed can use all or part of its movement to fly.',
        ),
        'swim?': type('string').describe(
          'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
        ),
        'walk?': type('string').describe(
          'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
        ),
      }).describe('Speed for a monster determines how fast it can move per turn.'),
      'subtype?': type('string').describe(
        'The sub-category of a monster used for classification of monsters."',
      ),
      'type?': type('string').describe('The type of monster.'),
      'xp?': type('number').describe(
        'The number of experience points (XP) a monster is worth is based on its challenge rating.',
      ),
    }),
  )
  .describe('`Monster`\n')

export type Monster = typeof MonsterSchema.infer

export const ProficiencySchema = type(APIReferenceSchema)
  .and(
    type({
      'classes?': type(APIReferenceSchema)
        .array()
        .describe('Classes that start with this proficiency.'),
      'races?': type(APIReferenceSchema)
        .array()
        .describe('Races that start with this proficiency.'),
      'reference?': APIReferenceSchema.describe(
        '`APIReference` to the full description of the related resource.\n',
      ),
      'type?': type('string').describe('The general category of the proficiency.'),
    }),
  )
  .describe('`Proficiency`\n')

export type Proficiency = typeof ProficiencySchema.infer

export const RaceSchema = type(APIReferenceSchema)
  .and(
    type({
      'ability_bonuses?': type(AbilityBonusSchema)
        .array()
        .describe('Racial bonuses to ability scores.'),
      'age?': type('string').describe('Flavor description of possible ages for this race.'),
      'alignment?': type('string').describe(
        'Flavor description of likely alignments this race takes.',
      ),
      'language_desc?': type('string').describe(
        'Flavor description of the languages this race knows.',
      ),
      'languages?': type(APIReferenceSchema)
        .array()
        .describe('Starting languages for all new characters of this race.'),
      'size?': type('string').describe('Size class of this race.'),
      'size_description?': type('string').describe(
        'Flavor description of height and weight for this race.',
      ),
      'speed?': type('number').describe('Base move speed for this race (in feet per round).'),
      'starting_proficiencies?': type(APIReferenceSchema)
        .array()
        .describe('Starting proficiencies for all new characters of this race.'),
      'starting_proficiency_options?': ChoiceSchema.describe(
        'Starting proficiency options for all new characters of this race.',
      ),
      'subraces?': type(APIReferenceSchema)
        .array()
        .describe('All possible subraces that this race includes.'),
      'traits?': type(APIReferenceSchema)
        .array()
        .describe('Racial traits that provide benefits to its members.'),
    }),
  )
  .describe('`Race`\n')

export type Race = typeof RaceSchema.infer

export const RuleSchema = type(APIReferenceSchema)
  .and(
    type({
      'desc?': type('string').describe('Description of the rule.'),
      'subsections?': type(APIReferenceSchema)
        .array()
        .describe('List of sections for each subheading underneath the rule in the SRD.'),
    }),
  )
  .describe('`Rule`\n')

export type Rule = typeof RuleSchema.infer

export const RuleSectionSchema = type(APIReferenceSchema)
  .and(type({ 'desc?': type('string').describe('Description of the rule.') }))
  .describe('`RuleSection`\n')

export type RuleSection = typeof RuleSectionSchema.infer

export const SkillSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(type({ 'ability_score?': APIReferenceSchema }))
  .describe('`Skill`\n')

export type Skill = typeof SkillSchema.infer

export const SpellSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'area_of_effect?': AreaOfEffectSchema,
      'attack_type?': type('string').describe('Attack type of the spell.'),
      'casting_time?': type('string').describe('How long it takes for the spell to activate.'),
      'classes?': type(APIReferenceSchema)
        .array()
        .describe('List of classes that are able to learn the spell.'),
      'components?': type("'V' | 'S' | 'M'")
        .array()
        .describe(
          'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
        ),
      'concentration?': type('boolean').describe(
        'Determines if a spell needs concentration to persist.',
      ),
      'damage?': type(DamageAtCharacterLevelSchema).or(DamageAtSlotLevelSchema),
      'duration?': type('string').describe('How long the spell effect lasts.'),
      'higher_level?': type('string[]').describe(
        'List of descriptions for casting the spell at higher levels.',
      ),
      'level?': type('number').describe('Level of the spell.'),
      'material?': type('string').describe('Material component for the spell to be cast.'),
      'range?': type('string').describe('Range of the spell, usually expressed in feet.'),
      'ritual?': type('boolean').describe(
        'Determines if a spell can be cast in a 10-min(in-game) ritual.',
      ),
      'school?': APIReferenceSchema.describe('Magic school this spell belongs to.'),
      'subclasses?': type(APIReferenceSchema)
        .array()
        .describe('List of subclasses that have access to the spell.'),
    }),
  )
  .describe('`Spell`\n')

export type Spell = typeof SpellSchema.infer

export const SpellPrerequisiteSchema = type(APIReferenceSchema)
  .and(type({ 'type?': type('string').describe('The type of prerequisite.') }))
  .describe('`SpellPrerequisite`\n')

export type SpellPrerequisite = typeof SpellPrerequisiteSchema.infer

export const SubclassSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'class?': APIReferenceSchema,
      'spells?': type(
        type({
          'prerequisites?': type(SpellPrerequisiteSchema).array(),
          'spell?': APIReferenceSchema,
        }),
      ).array(),
      'subclass_flavor?': type('string').describe(
        'Lore-friendly flavor text for a classes respective subclass.',
      ),
      'subclass_levels?': type('string').describe(
        'Resource url that shows the subclass level progression.',
      ),
    }),
  )
  .describe('`Subclass`\n')

export type Subclass = typeof SubclassSchema.infer

export const SubclassLevelSchema = type({
  'ability_score_bonuses?': type('number').describe(
    'Total number of ability score bonuses gained, added from previous levels.',
  ),
  'classspecific?': type({ '[string]': 'unknown' }).describe(
    'Class specific information such as dice values for bard songs and number of warlock invocations.',
  ),
  'features?': type(APIReferenceSchema).array().describe('List of features gained at this level.'),
  'index?': type('string').describe('Resource index for shorthand searching.'),
  'level?': type('number').describe('Number value for the current level object.'),
  'prof_bonus?': type('number').describe(
    'Proficiency bonus for this class at the specified level.',
  ),
  'spellcasting?': type({
    'cantrips_known?': 'number',
    'spell_slots_level_1?': 'number',
    'spell_slots_level_2?': 'number',
    'spell_slots_level_3?': 'number',
    'spell_slots_level_4?': 'number',
    'spell_slots_level_5?': 'number',
    'spell_slots_level_6?': 'number',
    'spell_slots_level_7?': 'number',
    'spell_slots_level_8?': 'number',
    'spell_slots_level_9?': 'number',
    'spells_known?': 'number',
  }).describe('Summary of spells known at this level.'),
  'url?': type('string').describe('URL of the referenced resource.'),
}).describe('`SubclassLevel`\n')

export type SubclassLevel = typeof SubclassLevelSchema.infer

export const SubclassLevelResourceSchema = type({
  'class?': APIReferenceSchema,
  'features?': type(APIReferenceSchema).array(),
  'index?': 'string',
  'level?': 'number',
  'subclass?': APIReferenceSchema,
  'url?': 'string',
})

export type SubclassLevelResource = typeof SubclassLevelResourceSchema.infer

export const SubraceSchema = type(APIReferenceSchema)
  .and(
    type({
      'ability_bonuses?': type(AbilityBonusSchema)
        .array()
        .describe('Additional ability bonuses for the subrace.'),
      'desc?': type('string').describe('Description of the subrace.'),
      'language_options?': ChoiceSchema.describe(
        'Starting languages to choose from for the subrace.',
      ),
      'languages?': type(APIReferenceSchema)
        .array()
        .describe('Starting languages for all new characters of the subrace.'),
      'race?': APIReferenceSchema.describe('Parent race for the subrace.'),
      'racial_traits?': type(APIReferenceSchema)
        .array()
        .describe('List of traits that for the subrace.'),
      'starting_proficiencies?': type(APIReferenceSchema)
        .array()
        .describe('Starting proficiencies for all new characters of the subrace.'),
    }),
  )
  .describe('`Subrace`\n')

export type Subrace = typeof SubraceSchema.infer

export const TraitSchema = type(type(APIReferenceSchema).and(ResourceDescriptionSchema))
  .and(
    type({
      'language_options?': ChoiceSchema,
      'proficiencies?': type(APIReferenceSchema)
        .array()
        .describe('List of `Proficiencies` this trait grants.'),
      'proficiency_choices?': ChoiceSchema,
      'races?': type(APIReferenceSchema)
        .array()
        .describe('List of `Races` that have access to the trait.'),
      'subraces?': type(APIReferenceSchema)
        .array()
        .describe('List of `Subraces` that have access to the trait.'),
      'trait_specific?': type(type(ChoiceSchema).or(ChoiceSchema))
        .or(
          type({
            'breath-weapon?': type({
              'area_of_effect?': AreaOfEffectSchema,
              'damage?': type({
                'damage_at_character_level?': type({ '[string]': 'string' }),
                'damage_type?': APIReferenceSchema,
              }),
              'dc?': DCSchema,
              'desc?': 'string',
              'name?': 'string',
              'usage?': type({ 'times?': 'number', 'type?': 'string' }).describe(
                'Description of the usage constraints of this action.',
              ),
            }).describe('The breath weapon action associated with a draconic ancestry.'),
            'damage-type?': APIReferenceSchema.describe(
              'A damage type associated with this trait.',
            ),
          }),
        )
        .describe('Information specific to this trait'),
    }),
  )
  .describe('`Trait`\n')

export type Trait = typeof TraitSchema.infer

export const WeaponPropertySchema = type(APIReferenceSchema)
  .and(ResourceDescriptionSchema)
  .describe('WeaponProperty')

export type WeaponProperty = typeof WeaponPropertySchema.infer

export const ErrorResponseSchema = type({ error: 'string' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const AbilityScoreIndexParamsSchema = type("'cha' | 'con' | 'dex' | 'int' | 'str' | 'wis'")
export const AlignmentIndexParamsSchema = type(
  "'chaotic-neutral' | 'chaotic-evil' | 'chaotic-good' | 'lawful-neutral' | 'lawful-evil' | 'lawful-good' | 'neutral' | 'neutral-evil' | 'neutral-good'",
)
export const BackgroundIndexParamsSchema = type("'acolyte'")
export const BaseEndpointIndexParamsSchema = type.enumerated(
  'ability-scores',
  'alignments',
  'backgrounds',
  'classes',
  'conditions',
  'damage-types',
  'equipment',
  'equipment-categories',
  'feats',
  'features',
  'languages',
  'magic-items',
  'magic-schools',
  'monsters',
  'proficiencies',
  'races',
  'rule-sections',
  'rules',
  'skills',
  'spells',
  'subclasses',
  'subraces',
  'traits',
  'weapon-properties',
)
export const ChallengeRatingFilterParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type('string').pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
        ? Number(data)
        : Number.NaN
      return Number.isFinite(value) ? value : ctx.error('a number')
    }),
  ).array(),
)
export const ClassIndexParamsSchema = type(
  "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
)
export const ClassLevelParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .to('number >= 0 & number <= 20')
export const ConditionIndexParamsSchema = type(
  "'blinded' | 'charmed' | 'deafened' | 'exhaustion' | 'frightened' | 'grappled' | 'incapacitated' | 'invisible' | 'paralyzed' | 'petrified' | 'poisoned' | 'prone' | 'restrained' | 'stunned' | 'unconscious'",
)
export const DamageTypeIndexParamsSchema = type(
  "'acid' | 'bludgeoning' | 'cold' | 'fire' | 'force' | 'lightning' | 'necrotic' | 'piercing' | 'poison' | 'psychic' | 'radiant' | 'slashing' | 'thunder'",
)
export const EquipmentIndexParamsSchema = type('string')
export const FeatureIndexParamsSchema = type('string')
export const LanguageIndexParamsSchema = type(
  "'abyssal' | 'celestial' | 'common' | 'deep-speech' | 'draconic' | 'dwarvish' | 'elvish' | 'giant' | 'gnomish' | 'goblin' | 'halfling' | 'infernal' | 'orc' | 'primordial' | 'sylvan' | 'undercommon'",
)
export const LevelFilterParamsSchema = type('unknown').pipe(
  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
  type(
    type('string').pipe((data, ctx) => {
      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
    }),
  ).array(),
)
export const LevelsSubclassFilterParamsSchema = type('string')
export const MagicSchoolIndexParamsSchema = type(
  "'abjuration' | 'conjuration' | 'divination' | 'enchantment' | 'evocation' | 'illusion' | 'necromancy' | 'transmutation'",
)
export const MonsterIndexParamsSchema = type('string')
export const ProficiencyIndexParamsSchema = type('string')
export const RaceIndexParamsSchema = type(
  "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
)
export const RuleIndexParamsSchema = type(
  "'adventuring' | 'appendix' | 'combat' | 'equipment' | 'spellcasting' | 'using-ability-scores'",
)
export const RuleSectionIndexParamsSchema = type.enumerated(
  'ability-checks',
  'ability-scores-and-modifiers',
  'actions-in-combat',
  'advantage-and-disadvantage',
  'between-adventures',
  'casting-a-spell',
  'cover',
  'damage-and-healing',
  'diseases',
  'fantasy-historical-pantheons',
  'madness',
  'making-an-attack',
  'mounted-combat',
  'movement',
  'movement-and-position',
  'objects',
  'poisons',
  'proficiency-bonus',
  'resting',
  'saving-throws',
  'sentient-magic-items',
  'standard-exchange-rates',
  'the-environment',
  'the-order-of-combat',
  'the-planes-of-existence',
  'time',
  'traps',
  'underwater-combat',
  'using-each-ability',
  'what-is-a-spell',
)
export const SchoolFilterParamsSchema = type('unknown')
  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
  .to('string[]')
export const SkillIndexParamsSchema = type.enumerated(
  'acrobatics',
  'animal-handling',
  'arcana',
  'athletics',
  'deception',
  'history',
  'insight',
  'intimidation',
  'investigation',
  'medicine',
  'nature',
  'perception',
  'performance',
  'persuasion',
  'religion',
  'sleight-of-hand',
  'stealth',
  'survival',
)
export const SpellIndexParamsSchema = type('string')
export const SpellLevelParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
      ? Number(data)
      : Number.NaN
    return Number.isFinite(value) ? value : ctx.error('a number')
  })
  .to('number >= 1 & number <= 9')
export const SubclassIndexParamsSchema = type(
  "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
)
export const SubraceIndexParamsSchema = type(
  "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'",
)
export const TraitIndexParamsSchema = type.enumerated(
  'artificers-lore',
  'brave',
  'breath-weapon',
  'damage-resistance',
  'darkvision',
  'draconic-ancestry',
  'draconic-ancestry-black',
  'draconic-ancestry-blue',
  'draconic-ancestry-brass',
  'draconic-ancestry-bronze',
  'draconic-ancestry-copper',
  'draconic-ancestry-gold',
  'draconic-ancestry-green',
  'draconic-ancestry-red',
  'draconic-ancestry-silver',
  'draconic-ancestry-white',
  'dwarven-combat-training',
  'dwarven-resilience',
  'dwarven-toughness',
  'elf-weapon-training',
  'extra-language',
  'fey-ancestry',
  'gnome-cunning',
  'halfling-nimbleness',
  'hellish-resistance',
  'high-elf-cantrip',
  'infernal-legacy',
  'keen-senses',
  'lucky',
  'menacing',
  'naturally-stealthy',
  'relentless-endurance',
  'savage-attacks',
  'skill-versatility',
  'stonecunning',
  'tinker',
  'tool-proficiency',
  'trance',
)
export const WeaponPropertyIndexParamsSchema = type(
  "'ammunition' | 'finesse' | 'heavy' | 'light' | 'loading' | 'monk' | 'reach' | 'special' | 'thrown' | 'two-handed' | 'versatile'",
)

export const getApiHandler = defineHandler({
  response: { '~standard': type({ '[string]': 'string' })['~standard'] },
})

export const getApiAbilityScoresIndexHandler = defineHandler({
  param: {
    '~standard': type({ index: "'cha' | 'con' | 'dex' | 'int' | 'str' | 'wis'" })['~standard'],
  },
  response: { '~standard': AbilityScoreSchema['~standard'] },
})

export const getApiAlignmentsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'chaotic-neutral' | 'chaotic-evil' | 'chaotic-good' | 'lawful-neutral' | 'lawful-evil' | 'lawful-good' | 'neutral' | 'neutral-evil' | 'neutral-good'",
    })['~standard'],
  },
  response: { '~standard': AlignmentSchema['~standard'] },
})

export const getApiBackgroundsIndexHandler = defineHandler({
  param: { '~standard': type({ index: "'acolyte'" })['~standard'] },
  response: { '~standard': BackgroundSchema['~standard'] },
})

export const getApiClassesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': ClassSchema['~standard'] },
})

export const getApiClassesIndexFeaturesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiClassesIndexLevelsHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  query: { '~standard': type({ 'subclass?': 'string' })['~standard'] },
  response: { '~standard': type(ClassLevelSchema).array()['~standard'] },
})

export const getApiClassesIndexLevelsClassLevelHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      class_level: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 20'),
    })['~standard'],
  },
  response: { '~standard': ClassLevelSchema['~standard'] },
})

export const getApiClassesIndexLevelsClassLevelFeaturesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      class_level: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 20'),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiClassesIndexLevelsSpellLevelSpellsHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      spell_level: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 1 & number <= 9'),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiClassesIndexMultiClassingHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': MulticlassingSchema['~standard'] },
})

export const getApiClassesIndexProficienciesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiClassesIndexSpellcastingHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': SpellcastingSchema['~standard'] },
})

export const getApiClassesIndexSpellsHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiClassesIndexSubclassesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiConditionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'blinded' | 'charmed' | 'deafened' | 'exhaustion' | 'frightened' | 'grappled' | 'incapacitated' | 'invisible' | 'paralyzed' | 'petrified' | 'poisoned' | 'prone' | 'restrained' | 'stunned' | 'unconscious'",
    })['~standard'],
  },
  response: { '~standard': ConditionSchema['~standard'] },
})

export const getApiDamageTypesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'acid' | 'bludgeoning' | 'cold' | 'fire' | 'force' | 'lightning' | 'necrotic' | 'piercing' | 'poison' | 'psychic' | 'radiant' | 'slashing' | 'thunder'",
    })['~standard'],
  },
  response: { '~standard': DamageTypeSchema['~standard'] },
})

export const getApiEquipmentCategoriesIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': EquipmentCategorySchema['~standard'] },
})

export const getApiEquipmentIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': EquipmentSchema['~standard'] },
})

export const getApiFeatsIndexHandler = defineHandler({
  param: { '~standard': type({ index: "'grappler'" })['~standard'] },
  response: { '~standard': FeatSchema['~standard'] },
})

export const getApiFeaturesIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': FeatureSchema['~standard'] },
})

export const getApiLanguagesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'abyssal' | 'celestial' | 'common' | 'deep-speech' | 'draconic' | 'dwarvish' | 'elvish' | 'giant' | 'gnomish' | 'goblin' | 'halfling' | 'infernal' | 'orc' | 'primordial' | 'sylvan' | 'undercommon'",
    })['~standard'],
  },
  response: { '~standard': LanguageSchema['~standard'] },
})

export const getApiMagicItemsIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': MagicItemSchema['~standard'] },
})

export const getApiMagicSchoolsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'abjuration' | 'conjuration' | 'divination' | 'enchantment' | 'evocation' | 'illusion' | 'necromancy' | 'transmutation'",
    })['~standard'],
  },
  response: { '~standard': MagicSchoolSchema['~standard'] },
})

export const getApiMonstersHandler = defineHandler({
  query: {
    '~standard': type({
      'challenge_rating?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiMonstersIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': MonsterSchema['~standard'] },
})

export const getApiProficienciesIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': ProficiencySchema['~standard'] },
})

export const getApiRacesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
    })['~standard'],
  },
  response: { '~standard': RaceSchema['~standard'] },
})

export const getApiRacesIndexProficienciesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiRacesIndexSubracesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiRacesIndexTraitsHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiRuleSectionsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index: type.enumerated(
        'ability-checks',
        'ability-scores-and-modifiers',
        'actions-in-combat',
        'advantage-and-disadvantage',
        'between-adventures',
        'casting-a-spell',
        'cover',
        'damage-and-healing',
        'diseases',
        'fantasy-historical-pantheons',
        'madness',
        'making-an-attack',
        'mounted-combat',
        'movement',
        'movement-and-position',
        'objects',
        'poisons',
        'proficiency-bonus',
        'resting',
        'saving-throws',
        'sentient-magic-items',
        'standard-exchange-rates',
        'the-environment',
        'the-order-of-combat',
        'the-planes-of-existence',
        'time',
        'traps',
        'underwater-combat',
        'using-each-ability',
        'what-is-a-spell',
      ),
    })['~standard'],
  },
  response: { '~standard': RuleSectionSchema['~standard'] },
})

export const getApiRulesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'adventuring' | 'appendix' | 'combat' | 'equipment' | 'spellcasting' | 'using-ability-scores'",
    })['~standard'],
  },
  response: { '~standard': RuleSchema['~standard'] },
})

export const getApiSkillsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index: type.enumerated(
        'acrobatics',
        'animal-handling',
        'arcana',
        'athletics',
        'deception',
        'history',
        'insight',
        'intimidation',
        'investigation',
        'medicine',
        'nature',
        'perception',
        'performance',
        'persuasion',
        'religion',
        'sleight-of-hand',
        'stealth',
        'survival',
      ),
    })['~standard'],
  },
  response: { '~standard': SkillSchema['~standard'] },
})

export const getApiSpellsHandler = defineHandler({
  query: {
    '~standard': type({
      'level?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'school?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiSpellsIndexHandler = defineHandler({
  param: { '~standard': type({ index: 'string' })['~standard'] },
  response: { '~standard': SpellSchema['~standard'] },
})

export const getApiSubclassesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
    })['~standard'],
  },
  response: { '~standard': SubclassSchema['~standard'] },
})

export const getApiSubclassesIndexFeaturesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiSubclassesIndexLevelsHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
    })['~standard'],
  },
  response: { '~standard': type(SubclassLevelResourceSchema).array()['~standard'] },
})

export const getApiSubclassesIndexLevelsSubclassLevelHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      subclass_level: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 20'),
    })['~standard'],
  },
  response: { '~standard': SubclassLevelSchema['~standard'] },
})

export const getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      subclass_level: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 20'),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiSubracesIndexHandler = defineHandler({
  param: {
    '~standard': type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" })[
      '~standard'
    ],
  },
  response: { '~standard': SubraceSchema['~standard'] },
})

export const getApiSubracesIndexProficienciesHandler = defineHandler({
  param: {
    '~standard': type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" })[
      '~standard'
    ],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiSubracesIndexTraitsHandler = defineHandler({
  param: {
    '~standard': type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" })[
      '~standard'
    ],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})

export const getApiTraitsIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index: type.enumerated(
        'artificers-lore',
        'brave',
        'breath-weapon',
        'damage-resistance',
        'darkvision',
        'draconic-ancestry',
        'draconic-ancestry-black',
        'draconic-ancestry-blue',
        'draconic-ancestry-brass',
        'draconic-ancestry-bronze',
        'draconic-ancestry-copper',
        'draconic-ancestry-gold',
        'draconic-ancestry-green',
        'draconic-ancestry-red',
        'draconic-ancestry-silver',
        'draconic-ancestry-white',
        'dwarven-combat-training',
        'dwarven-resilience',
        'dwarven-toughness',
        'elf-weapon-training',
        'extra-language',
        'fey-ancestry',
        'gnome-cunning',
        'halfling-nimbleness',
        'hellish-resistance',
        'high-elf-cantrip',
        'infernal-legacy',
        'keen-senses',
        'lucky',
        'menacing',
        'naturally-stealthy',
        'relentless-endurance',
        'savage-attacks',
        'skill-versatility',
        'stonecunning',
        'tinker',
        'tool-proficiency',
        'trance',
      ),
    })['~standard'],
  },
  response: { '~standard': TraitSchema['~standard'] },
})

export const getApiWeaponPropertiesIndexHandler = defineHandler({
  param: {
    '~standard': type({
      index:
        "'ammunition' | 'finesse' | 'heavy' | 'light' | 'loading' | 'monk' | 'reach' | 'special' | 'thrown' | 'two-handed' | 'versatile'",
    })['~standard'],
  },
  response: { '~standard': WeaponPropertySchema['~standard'] },
})

export const getApiEndpointHandler = defineHandler({
  param: {
    '~standard': type({
      endpoint: type.enumerated(
        'ability-scores',
        'alignments',
        'backgrounds',
        'classes',
        'conditions',
        'damage-types',
        'equipment',
        'equipment-categories',
        'feats',
        'features',
        'languages',
        'magic-items',
        'magic-schools',
        'monsters',
        'proficiencies',
        'races',
        'rule-sections',
        'rules',
        'skills',
        'spells',
        'subclasses',
        'subraces',
        'traits',
        'weapon-properties',
      ),
    })['~standard'],
  },
  response: { '~standard': APIReferenceListSchema['~standard'] },
})
