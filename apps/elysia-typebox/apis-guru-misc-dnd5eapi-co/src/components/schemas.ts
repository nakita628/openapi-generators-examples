import { t } from 'elysia'

export const APIReferenceSchema = t.Object(
  {
    index: t.Optional(t.String({ description: 'Resource index for shorthand searching.' })),
    name: t.Optional(t.String({ description: 'Name of the referenced resource.' })),
    url: t.Optional(t.String({ description: 'URL of the referenced resource.' })),
  },
  { description: '`APIReference`\n' },
)

export const APIReferenceListSchema = t.Object(
  {
    count: t.Optional(t.Number({ description: 'Total number of resources available.' })),
    results: t.Optional(t.Array(APIReferenceSchema)),
  },
  { description: '`APIReferenceList`\n' },
)

export const AbilityBonusSchema = t.Object({
  ability_score: t.Optional(APIReferenceSchema),
  bonus: t.Optional(t.Number({ description: 'Bonus amount for this ability score.' })),
})

export const ResourceDescriptionSchema = t.Object({
  desc: t.Optional(t.Array(t.String(), { description: 'Description of the resource.' })),
})

export const AbilityScoreSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      full_name: t.Optional(t.String({ description: 'Full name of the ability score.' })),
      skills: t.Optional(
        t.Array(APIReferenceSchema, { description: 'List of skills that use this ability score.' }),
      ),
    }),
  ],
  { description: '`AbilityScore`\n' },
)

export const AlignmentSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      abbreviation: t.Optional(
        t.String({ description: 'Abbreviation/initials/acronym for the alignment.' }),
      ),
      desc: t.Optional(t.String({ description: 'Brief description of the resource.' })),
    }),
  ],
  { description: '`Alignment`\n' },
)

export const AreaOfEffectSchema = t.Object({
  size: t.Optional(t.Number()),
  type: t.Optional(
    t.UnionEnum(['sphere', 'cone', 'cylinder', 'line', 'cube'], { default: undefined }),
  ),
})

export const CostSchema = t.Object(
  {
    quantity: t.Optional(t.Number({ description: 'Numerical amount of coins.' })),
    unit: t.Optional(t.String({ description: 'Unit of coinage.' })),
  },
  { description: '`Cost`\n' },
)

export const ArmorSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      armor_category: t.Optional(
        t.String({ description: 'The category of armor this falls into.' }),
      ),
      armor_class: t.Optional(
        t.Record(t.String(), t.String(), {
          description: 'Details on how to calculate armor class.',
        }),
      ),
      cost: t.Optional(CostSchema),
      equipment_category: t.Optional(APIReferenceSchema),
      stealth_disadvantage: t.Optional(
        t.Boolean({ description: 'Whether the armor gives disadvantage for Stealth.' }),
      ),
      str_minimum: t.Optional(t.Number({ description: 'Minimum STR required to use this armor.' })),
      weight: t.Optional(t.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { description: '`Armor`\n' },
)

export const DamageSchema = t.Object(
  { damage_dice: t.Optional(t.String()), damage_type: t.Optional(APIReferenceSchema) },
  { description: '`Damage`\n' },
)

export const DCSchema = t.Object(
  {
    dc_type: t.Optional(APIReferenceSchema),
    dc_value: t.Optional(t.Number({ description: 'Value to beat' })),
    success_type: t.Optional(
      t.String({
        description: 'Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"',
      }),
    ),
  },
  { description: '`DC`\n' },
)

const OptionModule = t.Module({
  Option: t.Union(
    [
      t.Object({
        item: t.Optional(APIReferenceSchema),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        action_name: t.Optional(t.String({ description: 'The name of the action.' })),
        count: t.Optional(
          t.Number({ description: 'The number of times this action can be repeated if chosen.' }),
        ),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
        type: t.Optional(
          t.UnionEnum(['melee', 'ranged', 'ability', 'magic'], {
            description: 'For attack options that can be melee, ranged, abilities, or thrown.',
            default: undefined,
          }),
        ),
      }),
      t.Object({
        items: t.Optional(t.Array(t.Ref('Option'))),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        choice: t.Optional(t.Ref('Choice')),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
        string: t.Optional(t.String({ description: 'The string.' })),
      }),
      t.Object({
        alignments: t.Optional(
          t.Array(APIReferenceSchema, {
            description: 'A list of alignments of those who might follow the ideal.',
          }),
        ),
        desc: t.Optional(t.String({ description: 'A description of the ideal.' })),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        count: t.Optional(t.Number({ description: 'Count' })),
        of: t.Optional(APIReferenceSchema),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        ability_score: t.Optional(APIReferenceSchema),
        minimum_score: t.Optional(
          t.Number({ description: 'The minimum score required to satisfy the prerequisite.' }),
        ),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        ability_score: t.Optional(APIReferenceSchema),
        bonus: t.Optional(
          t.Number({ description: 'The bonus being applied to the ability score' }),
        ),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        damage: t.Optional(
          t.Array(DamageSchema, { description: 'Damage dealt by the breath attack, if any.' }),
        ),
        dc: t.Optional(DCSchema),
        name: t.Optional(t.String({ description: 'Name of the breath' })),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
      t.Object({
        damage_dice: t.Optional(
          t.String({ description: 'Damage expressed in dice (e.g. "13d6").' }),
        ),
        damage_type: t.Optional(APIReferenceSchema),
        notes: t.Optional(t.String({ description: 'Information regarding the damage.' })),
        option_type: t.Optional(
          t.String({ description: 'Type of option; determines other attributes.' }),
        ),
      }),
    ],
    { description: '`Option`\n' },
  ),
  OptionSet: t.Union(
    [
      t.Object({
        option_set_type: t.Optional(
          t.String({ description: 'Type of option set; determines other attributes.' }),
        ),
        options_array: t.Optional(
          t.Array(t.Ref('Option'), { description: 'Array of options to choose from.' }),
        ),
      }),
      t.Object({
        equipment_category: t.Optional(APIReferenceSchema),
        option_set_type: t.Optional(
          t.String({ description: 'Type of option set; determines other attributes.' }),
        ),
      }),
      t.Object({
        option_set_type: t.Optional(
          t.String({ description: 'Type of option set; determines other attributes.' }),
        ),
        resource_list: t.Optional(
          t.String({ description: 'A reference (by URL) to a collection in the database.' }),
        ),
      }),
    ],
    { description: '`Option Set`\n' },
  ),
  Choice: t.Object(
    {
      choose: t.Optional(t.Number({ description: 'Number of items to pick from the list.' })),
      desc: t.Optional(t.String({ description: 'Description of the choice to be made.' })),
      from: t.Optional(t.Ref('OptionSet')),
      type: t.Optional(t.String({ description: 'Type of the resources to choose from.' })),
    },
    { description: '`Choice`\n' },
  ),
})

export const OptionSchema = OptionModule.Import('Option')

export const OptionSetSchema = OptionModule.Import('OptionSet')

export const ChoiceSchema = OptionModule.Import('Choice')

export const BackgroundSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      bonds: t.Optional(ChoiceSchema),
      feature: t.Optional(
        t.Object(
          { desc: t.Optional(t.Array(t.String())), name: t.Optional(t.String()) },
          { description: 'Special feature granted to new characters of this background.' },
        ),
      ),
      flaws: t.Optional(ChoiceSchema),
      ideals: t.Optional(ChoiceSchema),
      language_options: t.Optional(ChoiceSchema),
      personality_traits: t.Optional(
        t.Object({}, { description: 'Choice of personality traits for this background.' }),
      ),
      starting_equipment: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting equipment for all new characters of this background.',
        }),
      ),
      starting_equipment_options: t.Optional(ChoiceSchema),
      starting_proficiencies: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of this background.',
        }),
      ),
    }),
  ],
  { description: '`Background`\n' },
)

export const PrerequisiteSchema = t.Object(
  {
    ability_score: t.Optional(APIReferenceSchema),
    minimum_score: t.Optional(t.Number({ description: 'Minimum score to meet the prerequisite.' })),
  },
  { description: '`Prerequisite`\n' },
)

export const MulticlassingSchema = t.Object(
  {
    prerequisite_options: t.Optional(
      t.Array(ChoiceSchema, { description: 'List of choices of prerequisites to meet for.' }),
    ),
    prerequisites: t.Optional(
      t.Array(PrerequisiteSchema, { description: 'List of prerequisites that must be met.' }),
    ),
    proficiencies: t.Optional(
      t.Array(APIReferenceSchema, {
        description: 'List of proficiencies available when multiclassing.',
      }),
    ),
    proficiency_choices: t.Optional(
      t.Array(ChoiceSchema, {
        description: 'List of choices of proficiencies that are given when multiclassing.',
      }),
    ),
  },
  { description: '`Multiclassing`\n' },
)

export const SpellcastingSchema = t.Object(
  {
    info: t.Optional(
      t.Array(
        t.Object({
          desc: t.Optional(t.Array(t.String(), { description: 'Feature description.' })),
          name: t.Optional(t.String({ description: 'Feature name.' })),
        }),
        { description: "Descriptions of the class' ability to cast spells." },
      ),
    ),
    level: t.Optional(
      t.Number({
        description: 'Level at which the class can start using its spellcasting abilities.',
      }),
    ),
    spellcasting_ability: t.Optional(APIReferenceSchema),
  },
  { description: '`Spellcasting`\n' },
)

export const ClassSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      class_levels: t.Optional(
        t.String({ description: 'URL of the level resource for the class.' }),
      ),
      hit_die: t.Optional(t.Number({ description: 'Hit die of the class. (ex: 12 == 1d12).' })),
      multi_classing: t.Optional(MulticlassingSchema),
      proficiencies: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of starting proficiencies for all new characters of this class.',
        }),
      ),
      proficiency_choices: t.Optional(
        t.Array(ChoiceSchema, { description: 'List of choices of starting proficiencies.' }),
      ),
      saving_throws: t.Optional(
        t.Array(APIReferenceSchema, { description: 'Saving throws the class is proficient in.' }),
      ),
      spellcasting: t.Optional(SpellcastingSchema),
      spells: t.Optional(
        t.String({ description: 'URL of the spell resource list for the class.' }),
      ),
      starting_equipment: t.Optional(
        t.Array(
          t.Object({ equipment: t.Optional(APIReferenceSchema), quantity: t.Optional(t.Number()) }),
          {
            description:
              'List of equipment and their quantities all players of the class start with.',
          },
        ),
      ),
      starting_equipment_options: t.Optional(
        t.Array(ChoiceSchema, { description: 'List of choices of starting equipment.' }),
      ),
      subclasses: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of all possible subclasses this class can specialize in.',
        }),
      ),
    }),
  ],
  { description: '`Class`\n' },
)

export const ClassLevelSchema = t.Object(
  {
    ability_score_bonuses: t.Optional(
      t.Number({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      }),
    ),
    class_specific: t.Optional(
      t.Union(
        [
          t.Object(
            {
              brutal_critical_dice: t.Optional(t.Number()),
              rage_count: t.Optional(t.Number()),
              rage_damage_bonus: t.Optional(t.Number()),
            },
            { description: 'Barbarian Class Specific Features' },
          ),
          t.Object(
            {
              bardic_inspiration_dice: t.Optional(t.Number()),
              magical_secrets_max_5: t.Optional(t.Number()),
              magical_secrets_max_7: t.Optional(t.Number()),
              magical_secrets_max_9: t.Optional(t.Number()),
              song_of_rest_die: t.Optional(t.Number()),
            },
            { description: 'Bard Class Specific Features' },
          ),
          t.Object(
            {
              channel_divinity_charges: t.Optional(t.Number()),
              destroy_undead_cr: t.Optional(t.Number()),
            },
            { description: 'Cleric Class Specific Features' },
          ),
          t.Object(
            {
              wild_shape_fly: t.Optional(t.Boolean()),
              wild_shape_max_cr: t.Optional(t.Number()),
              wild_shape_swim: t.Optional(t.Boolean()),
            },
            { description: 'Druid Class Specific Features' },
          ),
          t.Object(
            {
              action_surges: t.Optional(t.Number()),
              extra_attacks: t.Optional(t.Number()),
              indomitable_uses: t.Optional(t.Number()),
            },
            { description: 'Fighter Class Specific Features' },
          ),
          t.Object(
            {
              ki_points: t.Optional(t.Number()),
              martial_arts: t.Optional(
                t.Object({
                  dice_count: t.Optional(t.Number()),
                  dice_value: t.Optional(t.Number()),
                }),
              ),
              unarmored_movement: t.Optional(t.Number()),
            },
            { description: 'Monk Class Specific Features' },
          ),
          t.Object(
            { aura_range: t.Optional(t.Number()) },
            { description: 'Paladin Class Specific Features' },
          ),
          t.Object(
            { favored_enemies: t.Optional(t.Number()), favored_terrain: t.Optional(t.Number()) },
            { description: 'Bard Ranger Specific Features' },
          ),
          t.Object(
            {
              sneak_attack: t.Optional(
                t.Object({
                  dice_count: t.Optional(t.Number()),
                  dice_value: t.Optional(t.Number()),
                }),
              ),
            },
            { description: 'Bard Rogue Specific Features' },
          ),
          t.Object(
            {
              creating_spell_slots: t.Optional(
                t.Array(
                  t.Object({
                    sorcery_point_cost: t.Optional(t.Number()),
                    spell_slot_level: t.Optional(t.Number()),
                  }),
                ),
              ),
              metamagic_known: t.Optional(t.Number()),
              sorcery_points: t.Optional(t.Number()),
            },
            { description: 'Bard Sorcerer Specific Features' },
          ),
          t.Object(
            {
              invocations_known: t.Optional(t.Number()),
              mystic_arcanum_level_6: t.Optional(t.Number()),
              mystic_arcanum_level_7: t.Optional(t.Number()),
              mystic_arcanum_level_8: t.Optional(t.Number()),
              mystic_arcanum_level_9: t.Optional(t.Number()),
            },
            { description: 'Bard Warlock Specific Features' },
          ),
          t.Object(
            { arcane_recover_levels: t.Optional(t.Number()) },
            { description: 'Wizard Class Specific Features' },
          ),
        ],
        {
          description:
            'Class specific information such as dice values for bard songs and number of warlock invocations.',
        },
      ),
    ),
    features: t.Optional(
      t.Array(APIReferenceSchema, { description: 'Features automatically gained at this level.' }),
    ),
    index: t.Optional(t.String({ description: 'Resource index for shorthand searching.' })),
    level: t.Optional(t.Number({ description: 'The number value for the current level object.' })),
    prof_bonus: t.Optional(
      t.Number({ description: 'Proficiency bonus for this class at the specified level.' }),
    ),
    spellcasting: t.Optional(
      t.Object(
        {
          cantrips_known: t.Optional(t.Number()),
          spell_slots_level_1: t.Optional(t.Number()),
          spell_slots_level_2: t.Optional(t.Number()),
          spell_slots_level_3: t.Optional(t.Number()),
          spell_slots_level_4: t.Optional(t.Number()),
          spell_slots_level_5: t.Optional(t.Number()),
          spell_slots_level_6: t.Optional(t.Number()),
          spell_slots_level_7: t.Optional(t.Number()),
          spell_slots_level_8: t.Optional(t.Number()),
          spell_slots_level_9: t.Optional(t.Number()),
          spells_known: t.Optional(t.Number()),
        },
        { description: 'Summary of spells known at this level.' },
      ),
    ),
    url: t.Optional(t.String({ description: 'URL of the referenced resource.' })),
  },
  { description: '`ClassLevel`\n' },
)

export const ConditionSchema = t.Intersect([APIReferenceSchema, ResourceDescriptionSchema], {
  description: '`Condition`\n',
})

export const DamageAtCharacterLevelSchema = t.Object(
  {
    damage_at_character_level: t.Optional(t.Object({})),
    damage_type: t.Optional(APIReferenceSchema),
  },
  { description: "'Spell Damage'\n" },
)

export const DamageAtSlotLevelSchema = t.Object(
  { damage_at_slot_level: t.Optional(t.Object({})), damage_type: t.Optional(APIReferenceSchema) },
  { description: "'Spell Damage'\n" },
)

export const DamageTypeSchema = t.Intersect([APIReferenceSchema, ResourceDescriptionSchema], {
  description: '`DamageType`\n',
})

export const WeaponSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      category_range: t.Optional(
        t.String({ description: 'A combination of weapon_category and weapon_range.' }),
      ),
      cost: t.Optional(CostSchema),
      damage: t.Optional(DamageSchema),
      equipment_category: t.Optional(APIReferenceSchema),
      properties: t.Optional(
        t.Array(APIReferenceSchema, { description: 'A list of the properties this weapon has.' }),
      ),
      range: t.Optional(
        t.Object({
          long: t.Optional(t.Number({ description: "The weapon's long range in feet." })),
          normal: t.Optional(t.Number({ description: "The weapon's normal range in feet." })),
        }),
      ),
      two_handed_damage: t.Optional(DamageSchema),
      weapon_category: t.Optional(
        t.String({ description: 'The category of weapon this falls into.' }),
      ),
      weapon_range: t.Optional(
        t.String({ description: 'Whether this is a Melee or Ranged weapon.' }),
      ),
      weight: t.Optional(t.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { description: '`Weapon`\n' },
)

export const GearSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      cost: t.Optional(CostSchema),
      equipment_category: t.Optional(APIReferenceSchema),
      gear_category: t.Optional(APIReferenceSchema),
      weight: t.Optional(t.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { description: '`Gear`\n' },
)

export const EquipmentPackSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      contents: t.Optional(
        t.Array(APIReferenceSchema, { description: 'The list of adventuring gear in the pack.' }),
      ),
      cost: t.Optional(CostSchema),
      equipment_category: t.Optional(APIReferenceSchema),
      gear_category: t.Optional(APIReferenceSchema),
    }),
  ],
  { description: '`EquipmentPack`\n' },
)

export const EquipmentSchema = t.Union(
  [WeaponSchema, ArmorSchema, GearSchema, EquipmentPackSchema],
  { description: '`Equipment`\n' },
)

export const EquipmentCategorySchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      equipment: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'A list of the equipment that falls into this category.',
        }),
      ),
    }),
  ],
  { description: '`EquipmentCategory`\n' },
)

export const FeatSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      prerequisites: t.Optional(
        t.Array(PrerequisiteSchema, {
          description: 'An object of APIReferences to ability scores and minimum scores.',
        }),
      ),
    }),
  ],
  { description: '`Feat`\n' },
)

export const FeatureSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      class: t.Optional(APIReferenceSchema),
      feature_specific: t.Optional(
        t.Object({}, { description: 'Information specific to this feature.' }),
      ),
      level: t.Optional(t.Number({ description: 'The level this feature is gained.' })),
      parent: t.Optional(APIReferenceSchema),
      prerequisites: t.Optional(
        t.Array(
          t.Union([
            t.Object({ level: t.Optional(t.Number()), type: t.Optional(t.String()) }),
            t.Object({ feature: t.Optional(t.String()), type: t.Optional(t.String()) }),
            t.Object({ spell: t.Optional(t.String()), type: t.Optional(t.String()) }),
          ]),
          {
            example: [
              { level: 3, type: 'level' },
              { feature: 'martial-archetype', type: 'feature' },
              { spell: 'shield', type: 'spell' },
            ],
            description: 'The prerequisites for this feature.',
          },
        ),
      ),
      subclass: t.Optional(APIReferenceSchema),
    }),
  ],
  { description: '`Feature`\n' },
)

export const LanguageSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      desc: t.Optional(t.String({ description: 'Brief description of the language.' })),
      script: t.Optional(t.String({ description: 'Script used for writing in the language.' })),
      type: t.Optional(t.UnionEnum(['Standard', 'Exotic'], { default: undefined })),
      typical_speakers: t.Optional(
        t.Array(t.String(), { description: 'List of races that tend to speak the language.' }),
      ),
    }),
  ],
  { description: '`Language`\n' },
)

export const MagicItemSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      equipment_category: t.Optional(APIReferenceSchema),
      rarity: t.Optional(
        t.Object({
          name: t.Optional(
            t.UnionEnum(
              ['Varies', 'Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'],
              { description: 'The rarity of the item.', default: undefined },
            ),
          ),
        }),
      ),
      variant: t.Optional(t.Boolean({ description: 'Whether this is a variant or not' })),
      variants: t.Optional(t.Array(APIReferenceSchema)),
    }),
  ],
  { description: '`MagicItem`\n' },
)

export const MagicSchoolSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({ desc: t.Optional(t.String({ description: 'Brief description of the resource.' })) }),
  ],
  { description: '`MagicSchool`\n' },
)

export const MonsterSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      charisma: t.Optional(
        t.Number({ description: "A monster's ability to charm or intimidate a player." }),
      ),
      constitution: t.Optional(t.Number({ description: 'How sturdy a monster is."' })),
      dexterity: t.Optional(
        t.Number({ description: "The monster's ability for swift movement or stealth" }),
      ),
      intelligence: t.Optional(
        t.Number({ description: "The monster's ability to outsmart a player." }),
      ),
      strength: t.Optional(t.Number({ description: 'How hard a monster can hit a player.' })),
      wisdom: t.Optional(
        t.Number({ description: "A monster's ability to ascertain the player's plan." }),
      ),
    }),
    t.Object({
      actions: t.Optional(
        t.Array(
          t.Object(
            {
              action_options: t.Optional(ChoiceSchema),
              actions: t.Optional(
                t.Array(
                  t.Object({
                    action_name: t.Optional(t.String()),
                    count: t.Optional(t.Number()),
                    type: t.Optional(
                      t.UnionEnum(['melee', 'ranged', 'ability', 'magic'], { default: undefined }),
                    ),
                  }),
                ),
              ),
              attack_bonus: t.Optional(t.Number()),
              attacks: t.Optional(
                t.Array(
                  t.Object({
                    damage: t.Optional(t.Unknown()),
                    dc: t.Optional(DCSchema),
                    name: t.Optional(t.String()),
                  }),
                ),
              ),
              damage: t.Optional(
                t.Array(
                  t.Object(
                    {
                      damage_dice: t.Optional(
                        t.String({ pattern: '^\\d+d\\d+(\\+\\d+)?$', example: '2d6+5' }),
                      ),
                      damage_type: t.Optional(APIReferenceSchema),
                    },
                    { description: 'Damage type and dice associated with a particular attack.' },
                  ),
                ),
              ),
              dc: t.Optional(DCSchema),
              desc: t.Optional(t.String()),
              multiattack_type: t.Optional(t.String()),
              name: t.Optional(t.String()),
              options: t.Optional(ChoiceSchema),
            },
            {
              description:
                'Action available to a `Monster` in addition to the standard creature actions.',
            },
          ),
          {
            description:
              'A list of actions that are available to the monster to take during combat.',
          },
        ),
      ),
      alignments: t.Optional(
        t.UnionEnum(
          [
            'chaotic neutral',
            'chaotic evil',
            'chaotic good',
            'lawful neutral',
            'lawful evil',
            'lawful good',
            'neutral',
            'neutral evil',
            'neutral good',
            'any alignment',
            'unaligned',
          ],
          { description: "A creature's general moral and personal attitudes.", default: undefined },
        ),
      ),
      armor_class: t.Optional(
        t.Array(
          t.Union(
            [
              t.Object({
                desc: t.Optional(t.String()),
                type: t.Optional(t.Literal('dex')),
                value: t.Optional(t.Number()),
              }),
              t.Object({
                desc: t.Optional(t.String()),
                type: t.Optional(t.Literal('natural')),
                value: t.Optional(t.Number()),
              }),
              t.Object({
                armor: t.Optional(t.Array(APIReferenceSchema)),
                desc: t.Optional(t.String()),
                type: t.Optional(t.Literal('armor')),
                value: t.Optional(t.Number()),
              }),
              t.Object({
                desc: t.Optional(t.String()),
                spell: t.Optional(APIReferenceSchema),
                type: t.Optional(t.Literal('spell')),
                value: t.Optional(t.Number()),
              }),
              t.Object({
                condition: t.Optional(APIReferenceSchema),
                desc: t.Optional(t.String()),
                type: t.Optional(t.Literal('condition')),
                value: t.Optional(t.Number()),
              }),
            ],
            { description: 'The armor class of a monster.' },
          ),
          { description: 'The difficulty for a player to successfully deal damage to a monster.' },
        ),
      ),
      challenge_rating: t.Optional(
        t.Number({
          minimum: 0,
          maximum: 21,
          description:
            "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
        }),
      ),
      condition_immunities: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'A list of conditions that a monster is immune to.',
        }),
      ),
      damage_immunities: t.Optional(
        t.Array(t.String(), {
          description: 'A list of damage types that a monster will take double damage from.',
        }),
      ),
      damage_resistances: t.Optional(
        t.Array(t.String(), {
          description: 'A list of damage types that a monster will take half damage from.',
        }),
      ),
      damage_vulnerabilities: t.Optional(
        t.Array(t.String(), {
          description: 'A list of damage types that a monster will take double damage from.',
        }),
      ),
      forms: t.Optional(
        t.Array(APIReferenceSchema, {
          description:
            'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
        }),
      ),
      hit_dice: t.Optional(
        t.String({
          description:
            'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
        }),
      ),
      hit_points: t.Optional(
        t.Number({
          description:
            'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
        }),
      ),
      hit_points_roll: t.Optional(
        t.String({
          description:
            "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
        }),
      ),
      image: t.Optional(t.String({ description: 'The image url of the monster.' })),
      languages: t.Optional(t.String({ description: 'The languages a monster is able to speak.' })),
      legendary_actions: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'A list of legendary actions that are available to the monster to take during combat.',
        }),
      ),
      proficiencies: t.Optional(
        t.Array(
          t.Object({ proficiency: t.Optional(APIReferenceSchema), value: t.Optional(t.Number()) }),
          { description: 'A list of proficiencies of a monster.' },
        ),
      ),
      reactions: t.Optional(
        t.Array(t.Unknown(), {
          description:
            'A list of reactions that is available to the monster to take during combat.',
        }),
      ),
      senses: t.Optional(
        t.Object({
          blindsight: t.Optional(
            t.String({
              description:
                'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
            }),
          ),
          darkvision: t.Optional(
            t.String({
              description:
                'A monster with darkvision can see in the dark within a specific radius.',
            }),
          ),
          passive_perception: t.Optional(
            t.Number({ description: "The monster's passive perception (wisdom) score." }),
          ),
          tremorsense: t.Optional(
            t.String({
              description:
                'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
            }),
          ),
          truesight: t.Optional(
            t.String({
              description:
                'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
            }),
          ),
        }),
      ),
      size: t.Optional(
        t.UnionEnum(['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'], {
          description: 'The size of the monster ranging from Tiny to Gargantuan."',
          default: undefined,
        }),
      ),
      special_abilities: t.Optional(
        t.Array(
          t.Object({
            attack_bonus: t.Optional(t.Number()),
            damage: t.Optional(t.Array(t.Unknown())),
            dc: t.Optional(DCSchema),
            desc: t.Optional(t.String()),
            name: t.Optional(t.String()),
            spellcasting: t.Optional(
              t.Object({
                ability: t.Optional(APIReferenceSchema),
                components_required: t.Optional(t.Array(t.String())),
                dc: t.Optional(t.Number()),
                modifier: t.Optional(t.Number()),
                school: t.Optional(t.String()),
                slots: t.Optional(t.Record(t.String(), t.Number())),
                spells: t.Optional(
                  t.Array(
                    t.Object({
                      level: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      url: t.Optional(t.String()),
                      usage: t.Optional(t.Unknown()),
                    }),
                  ),
                ),
              }),
            ),
            usage: t.Optional(
              t.Object({
                rest_types: t.Optional(t.Array(t.String())),
                times: t.Optional(t.Number()),
                type: t.Optional(
                  t.UnionEnum(['at will', 'per day', 'recharge after rest', 'recharge on roll'], {
                    default: undefined,
                  }),
                ),
              }),
            ),
          }),
          { description: "A list of the monster's special abilities." },
        ),
      ),
      speed: t.Optional(
        t.Object(
          {
            burrow: t.Optional(
              t.String({
                description:
                  'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
              }),
            ),
            climb: t.Optional(
              t.String({
                description:
                  'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
              }),
            ),
            fly: t.Optional(
              t.String({
                description:
                  'A monster that has a flying speed can use all or part of its movement to fly.',
              }),
            ),
            swim: t.Optional(
              t.String({
                description:
                  'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
              }),
            ),
            walk: t.Optional(
              t.String({
                description:
                  'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
              }),
            ),
          },
          { description: 'Speed for a monster determines how fast it can move per turn.' },
        ),
      ),
      subtype: t.Optional(
        t.String({
          description: 'The sub-category of a monster used for classification of monsters."',
        }),
      ),
      type: t.Optional(t.String({ description: 'The type of monster.' })),
      xp: t.Optional(
        t.Number({
          description:
            'The number of experience points (XP) a monster is worth is based on its challenge rating.',
        }),
      ),
    }),
  ],
  { description: '`Monster`\n' },
)

export const ProficiencySchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      classes: t.Optional(
        t.Array(APIReferenceSchema, { description: 'Classes that start with this proficiency.' }),
      ),
      races: t.Optional(
        t.Array(APIReferenceSchema, { description: 'Races that start with this proficiency.' }),
      ),
      reference: t.Optional(APIReferenceSchema),
      type: t.Optional(t.String({ description: 'The general category of the proficiency.' })),
    }),
  ],
  { description: '`Proficiency`\n' },
)

export const RaceSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      ability_bonuses: t.Optional(
        t.Array(AbilityBonusSchema, { description: 'Racial bonuses to ability scores.' }),
      ),
      age: t.Optional(
        t.String({ description: 'Flavor description of possible ages for this race.' }),
      ),
      alignment: t.Optional(
        t.String({ description: 'Flavor description of likely alignments this race takes.' }),
      ),
      language_desc: t.Optional(
        t.String({ description: 'Flavor description of the languages this race knows.' }),
      ),
      languages: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting languages for all new characters of this race.',
        }),
      ),
      size: t.Optional(t.String({ description: 'Size class of this race.' })),
      size_description: t.Optional(
        t.String({ description: 'Flavor description of height and weight for this race.' }),
      ),
      speed: t.Optional(
        t.Number({ description: 'Base move speed for this race (in feet per round).' }),
      ),
      starting_proficiencies: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of this race.',
        }),
      ),
      starting_proficiency_options: t.Optional(ChoiceSchema),
      subraces: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'All possible subraces that this race includes.',
        }),
      ),
      traits: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Racial traits that provide benefits to its members.',
        }),
      ),
    }),
  ],
  { description: '`Race`\n' },
)

export const RuleSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      desc: t.Optional(t.String({ description: 'Description of the rule.' })),
      subsections: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of sections for each subheading underneath the rule in the SRD.',
        }),
      ),
    }),
  ],
  { description: '`Rule`\n' },
)

export const RuleSectionSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({ desc: t.Optional(t.String({ description: 'Description of the rule.' })) }),
  ],
  { description: '`RuleSection`\n' },
)

export const SkillSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({ ability_score: t.Optional(APIReferenceSchema) }),
  ],
  { description: '`Skill`\n' },
)

export const SpellSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      area_of_effect: t.Optional(AreaOfEffectSchema),
      attack_type: t.Optional(t.String({ description: 'Attack type of the spell.' })),
      casting_time: t.Optional(
        t.String({ description: 'How long it takes for the spell to activate.' }),
      ),
      classes: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of classes that are able to learn the spell.',
        }),
      ),
      components: t.Optional(
        t.Array(t.UnionEnum(['V', 'S', 'M'], { default: undefined }), {
          description:
            'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
        }),
      ),
      concentration: t.Optional(
        t.Boolean({ description: 'Determines if a spell needs concentration to persist.' }),
      ),
      damage: t.Optional(t.Union([DamageAtCharacterLevelSchema, DamageAtSlotLevelSchema])),
      duration: t.Optional(t.String({ description: 'How long the spell effect lasts.' })),
      higher_level: t.Optional(
        t.Array(t.String(), {
          description: 'List of descriptions for casting the spell at higher levels.',
        }),
      ),
      level: t.Optional(t.Number({ description: 'Level of the spell.' })),
      material: t.Optional(
        t.String({ description: 'Material component for the spell to be cast.' }),
      ),
      range: t.Optional(
        t.String({ description: 'Range of the spell, usually expressed in feet.' }),
      ),
      ritual: t.Optional(
        t.Boolean({
          description: 'Determines if a spell can be cast in a 10-min(in-game) ritual.',
        }),
      ),
      school: t.Optional(APIReferenceSchema),
      subclasses: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of subclasses that have access to the spell.',
        }),
      ),
    }),
  ],
  { description: '`Spell`\n' },
)

export const SpellPrerequisiteSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({ type: t.Optional(t.String({ description: 'The type of prerequisite.' })) }),
  ],
  { description: '`SpellPrerequisite`\n' },
)

export const SubclassSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      class: t.Optional(APIReferenceSchema),
      spells: t.Optional(
        t.Array(
          t.Object({
            prerequisites: t.Optional(t.Array(SpellPrerequisiteSchema)),
            spell: t.Optional(APIReferenceSchema),
          }),
        ),
      ),
      subclass_flavor: t.Optional(
        t.String({ description: 'Lore-friendly flavor text for a classes respective subclass.' }),
      ),
      subclass_levels: t.Optional(
        t.String({ description: 'Resource url that shows the subclass level progression.' }),
      ),
    }),
  ],
  { description: '`Subclass`\n' },
)

export const SubclassLevelSchema = t.Object(
  {
    ability_score_bonuses: t.Optional(
      t.Number({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      }),
    ),
    classspecific: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        description:
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
      }),
    ),
    features: t.Optional(
      t.Array(APIReferenceSchema, { description: 'List of features gained at this level.' }),
    ),
    index: t.Optional(t.String({ description: 'Resource index for shorthand searching.' })),
    level: t.Optional(t.Number({ description: 'Number value for the current level object.' })),
    prof_bonus: t.Optional(
      t.Number({ description: 'Proficiency bonus for this class at the specified level.' }),
    ),
    spellcasting: t.Optional(
      t.Object(
        {
          cantrips_known: t.Optional(t.Number()),
          spell_slots_level_1: t.Optional(t.Number()),
          spell_slots_level_2: t.Optional(t.Number()),
          spell_slots_level_3: t.Optional(t.Number()),
          spell_slots_level_4: t.Optional(t.Number()),
          spell_slots_level_5: t.Optional(t.Number()),
          spell_slots_level_6: t.Optional(t.Number()),
          spell_slots_level_7: t.Optional(t.Number()),
          spell_slots_level_8: t.Optional(t.Number()),
          spell_slots_level_9: t.Optional(t.Number()),
          spells_known: t.Optional(t.Number()),
        },
        { description: 'Summary of spells known at this level.' },
      ),
    ),
    url: t.Optional(t.String({ description: 'URL of the referenced resource.' })),
  },
  { description: '`SubclassLevel`\n' },
)

export const SubclassLevelResourceSchema = t.Object({
  class: t.Optional(APIReferenceSchema),
  features: t.Optional(t.Array(APIReferenceSchema)),
  index: t.Optional(t.String()),
  level: t.Optional(t.Number()),
  subclass: t.Optional(APIReferenceSchema),
  url: t.Optional(t.String()),
})

export const SubraceSchema = t.Intersect(
  [
    APIReferenceSchema,
    t.Object({
      ability_bonuses: t.Optional(
        t.Array(AbilityBonusSchema, { description: 'Additional ability bonuses for the subrace.' }),
      ),
      desc: t.Optional(t.String({ description: 'Description of the subrace.' })),
      language_options: t.Optional(ChoiceSchema),
      languages: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting languages for all new characters of the subrace.',
        }),
      ),
      race: t.Optional(APIReferenceSchema),
      racial_traits: t.Optional(
        t.Array(APIReferenceSchema, { description: 'List of traits that for the subrace.' }),
      ),
      starting_proficiencies: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of the subrace.',
        }),
      ),
    }),
  ],
  { description: '`Subrace`\n' },
)

export const TraitSchema = t.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    t.Object({
      language_options: t.Optional(ChoiceSchema),
      proficiencies: t.Optional(
        t.Array(APIReferenceSchema, { description: 'List of `Proficiencies` this trait grants.' }),
      ),
      proficiency_choices: t.Optional(ChoiceSchema),
      races: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of `Races` that have access to the trait.',
        }),
      ),
      subraces: t.Optional(
        t.Array(APIReferenceSchema, {
          description: 'List of `Subraces` that have access to the trait.',
        }),
      ),
      trait_specific: t.Optional(
        t.Union(
          [
            ChoiceSchema,
            ChoiceSchema,
            t.Object({
              'breath-weapon': t.Optional(
                t.Object(
                  {
                    area_of_effect: t.Optional(AreaOfEffectSchema),
                    damage: t.Optional(
                      t.Object({
                        damage_at_character_level: t.Optional(t.Record(t.String(), t.String())),
                        damage_type: t.Optional(APIReferenceSchema),
                      }),
                    ),
                    dc: t.Optional(DCSchema),
                    desc: t.Optional(t.String()),
                    name: t.Optional(t.String()),
                    usage: t.Optional(
                      t.Object(
                        { times: t.Optional(t.Number()), type: t.Optional(t.String()) },
                        { description: 'Description of the usage constraints of this action.' },
                      ),
                    ),
                  },
                  { description: 'The breath weapon action associated with a draconic ancestry.' },
                ),
              ),
              'damage-type': t.Optional(APIReferenceSchema),
            }),
          ],
          { description: 'Information specific to this trait' },
        ),
      ),
    }),
  ],
  { description: '`Trait`\n' },
)

export const WeaponPropertySchema = t.Intersect([APIReferenceSchema, ResourceDescriptionSchema], {
  description: 'WeaponProperty',
})

export const ErrorResponseSchema = t.Object({ error: t.String() })
