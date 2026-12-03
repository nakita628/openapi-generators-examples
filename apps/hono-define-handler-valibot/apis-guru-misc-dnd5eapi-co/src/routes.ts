import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIReferenceSchema = v.pipe(
  v.partial(
    v.object({
      index: v.pipe(v.string(), v.description('Resource index for shorthand searching.')),
      name: v.pipe(v.string(), v.description('Name of the referenced resource.')),
      url: v.pipe(v.string(), v.description('URL of the referenced resource.')),
    }),
  ),
  v.description('`APIReference`\n'),
)

export type APIReference = v.InferOutput<typeof APIReferenceSchema>

export const APIReferenceListSchema = v.pipe(
  v.partial(
    v.object({
      count: v.pipe(v.number(), v.description('Total number of resources available.')),
      results: v.array(APIReferenceSchema),
    }),
  ),
  v.description('`APIReferenceList`\n'),
)

export type APIReferenceList = v.InferOutput<typeof APIReferenceListSchema>

export const AbilityBonusSchema = v.partial(
  v.object({
    ability_score: APIReferenceSchema,
    bonus: v.pipe(v.number(), v.description('Bonus amount for this ability score.')),
  }),
)

export type AbilityBonus = v.InferOutput<typeof AbilityBonusSchema>

export const ResourceDescriptionSchema = v.partial(
  v.object({ desc: v.pipe(v.array(v.string()), v.description('Description of the resource.')) }),
)

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const AbilityScoreSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        full_name: v.pipe(v.string(), v.description('Full name of the ability score.')),
        skills: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of skills that use this ability score.'),
        ),
      }),
    ),
  ]),
  v.description('`AbilityScore`\n'),
)

export type AbilityScore = v.InferOutput<typeof AbilityScoreSchema>

export const AlignmentSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        abbreviation: v.pipe(
          v.string(),
          v.description('Abbreviation/initials/acronym for the alignment.'),
        ),
        desc: v.pipe(v.string(), v.description('Brief description of the resource.')),
      }),
    ),
  ]),
  v.description('`Alignment`\n'),
)

export type Alignment = v.InferOutput<typeof AlignmentSchema>

export const AreaOfEffectSchema = v.partial(
  v.object({ size: v.number(), type: v.picklist(['sphere', 'cone', 'cylinder', 'line', 'cube']) }),
)

export type AreaOfEffect = v.InferOutput<typeof AreaOfEffectSchema>

export const CostSchema = v.pipe(
  v.partial(
    v.object({
      quantity: v.pipe(v.number(), v.description('Numerical amount of coins.')),
      unit: v.pipe(v.string(), v.description('Unit of coinage.')),
    }),
  ),
  v.description('`Cost`\n'),
)

export type Cost = v.InferOutput<typeof CostSchema>

export const ArmorSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        armor_category: v.pipe(v.string(), v.description('The category of armor this falls into.')),
        armor_class: v.pipe(
          v.record(v.string(), v.string()),
          v.description('Details on how to calculate armor class.'),
        ),
        cost: CostSchema,
        equipment_category: APIReferenceSchema,
        stealth_disadvantage: v.pipe(
          v.boolean(),
          v.description('Whether the armor gives disadvantage for Stealth.'),
        ),
        str_minimum: v.pipe(v.number(), v.description('Minimum STR required to use this armor.')),
        weight: v.pipe(v.number(), v.description('How much the equipment weighs.')),
      }),
    ),
  ]),
  v.description('`Armor`\n'),
)

export type Armor = v.InferOutput<typeof ArmorSchema>

export const DamageSchema = v.pipe(
  v.partial(v.object({ damage_dice: v.string(), damage_type: APIReferenceSchema })),
  v.description('`Damage`\n'),
)

export type Damage = v.InferOutput<typeof DamageSchema>

export const DCSchema = v.pipe(
  v.partial(
    v.object({
      dc_type: APIReferenceSchema,
      dc_value: v.pipe(v.number(), v.description('Value to beat')),
      success_type: v.pipe(
        v.string(),
        v.description('Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"'),
      ),
    }),
  ),
  v.description('`DC`\n'),
)

export type DC = v.InferOutput<typeof DCSchema>

type ChoiceType = {
  choose?: number | undefined
  desc?: string | undefined
  from?: v.InferOutput<typeof OptionSetSchema> | undefined
  type?: string | undefined
}

export const ChoiceSchema: v.GenericSchema<ChoiceType> = v.pipe(
  v.partial(
    v.object({
      choose: v.pipe(v.number(), v.description('Number of items to pick from the list.')),
      desc: v.pipe(v.string(), v.description('Description of the choice to be made.')),
      from: v.lazy(() => OptionSetSchema),
      type: v.pipe(v.string(), v.description('Type of the resources to choose from.')),
    }),
  ),
  v.description('`Choice`\n'),
)

export type Choice = v.InferOutput<typeof ChoiceSchema>

type OptionSetType =
  | {
      option_set_type?: string | undefined
      options_array?: v.InferOutput<typeof OptionSchema>[] | undefined
    }
  | {
      equipment_category?: v.InferOutput<typeof APIReferenceSchema> | undefined
      option_set_type?: string | undefined
    }
  | { option_set_type?: string | undefined; resource_list?: string | undefined }

export const OptionSetSchema: v.GenericSchema<OptionSetType> = v.pipe(
  v.union([
    v.partial(
      v.object({
        option_set_type: v.pipe(
          v.string(),
          v.description('Type of option set; determines other attributes.'),
        ),
        options_array: v.pipe(
          v.array(v.lazy(() => OptionSchema)),
          v.description('Array of options to choose from.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        equipment_category: APIReferenceSchema,
        option_set_type: v.pipe(
          v.string(),
          v.description('Type of option set; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        option_set_type: v.pipe(
          v.string(),
          v.description('Type of option set; determines other attributes.'),
        ),
        resource_list: v.pipe(
          v.string(),
          v.description('A reference (by URL) to a collection in the database.'),
        ),
      }),
    ),
  ]),
  v.description('`Option Set`\n'),
)

export type OptionSet = v.InferOutput<typeof OptionSetSchema>

type OptionType =
  | {
      item?: v.InferOutput<typeof APIReferenceSchema> | undefined
      option_type?: string | undefined
    }
  | {
      action_name?: string | undefined
      count?: number | undefined
      option_type?: string | undefined
      type?: 'melee' | 'ranged' | 'ability' | 'magic' | undefined
    }
  | { items?: OptionType[] | undefined; option_type?: string | undefined }
  | { choice?: v.InferOutput<typeof ChoiceSchema> | undefined; option_type?: string | undefined }
  | { option_type?: string | undefined; string?: string | undefined }
  | {
      alignments?: v.InferOutput<typeof APIReferenceSchema>[] | undefined
      desc?: string | undefined
      option_type?: string | undefined
    }
  | {
      count?: number | undefined
      of?: v.InferOutput<typeof APIReferenceSchema> | undefined
      option_type?: string | undefined
    }
  | {
      ability_score?: v.InferOutput<typeof APIReferenceSchema> | undefined
      minimum_score?: number | undefined
      option_type?: string | undefined
    }
  | {
      ability_score?: v.InferOutput<typeof APIReferenceSchema> | undefined
      bonus?: number | undefined
      option_type?: string | undefined
    }
  | {
      damage?: v.InferOutput<typeof DamageSchema>[] | undefined
      dc?: v.InferOutput<typeof DCSchema> | undefined
      name?: string | undefined
      option_type?: string | undefined
    }
  | {
      damage_dice?: string | undefined
      damage_type?: v.InferOutput<typeof APIReferenceSchema> | undefined
      notes?: string | undefined
      option_type?: string | undefined
    }

export const OptionSchema: v.GenericSchema<OptionType> = v.pipe(
  v.union([
    v.partial(
      v.object({
        item: APIReferenceSchema,
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        action_name: v.pipe(v.string(), v.description('The name of the action.')),
        count: v.pipe(
          v.number(),
          v.description('The number of times this action can be repeated if chosen.'),
        ),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
        type: v.pipe(
          v.picklist(['melee', 'ranged', 'ability', 'magic']),
          v.description('For attack options that can be melee, ranged, abilities, or thrown.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        items: v.array(v.lazy(() => OptionSchema)),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        choice: v.lazy(() => ChoiceSchema),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
        string: v.pipe(v.string(), v.description('The string.')),
      }),
    ),
    v.partial(
      v.object({
        alignments: v.pipe(
          v.array(APIReferenceSchema),
          v.description('A list of alignments of those who might follow the ideal.'),
        ),
        desc: v.pipe(v.string(), v.description('A description of the ideal.')),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        count: v.pipe(v.number(), v.description('Count')),
        of: APIReferenceSchema,
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        ability_score: APIReferenceSchema,
        minimum_score: v.pipe(
          v.number(),
          v.description('The minimum score required to satisfy the prerequisite.'),
        ),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        ability_score: APIReferenceSchema,
        bonus: v.pipe(v.number(), v.description('The bonus being applied to the ability score')),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        damage: v.pipe(
          v.array(DamageSchema),
          v.description('Damage dealt by the breath attack, if any.'),
        ),
        dc: DCSchema,
        name: v.pipe(v.string(), v.description('Name of the breath')),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
    v.partial(
      v.object({
        damage_dice: v.pipe(v.string(), v.description('Damage expressed in dice (e.g. "13d6").')),
        damage_type: APIReferenceSchema,
        notes: v.pipe(v.string(), v.description('Information regarding the damage.')),
        option_type: v.pipe(
          v.string(),
          v.description('Type of option; determines other attributes.'),
        ),
      }),
    ),
  ]),
  v.description('`Option`\n'),
)

export type Option = v.InferOutput<typeof OptionSchema>

export const BackgroundSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        bonds: ChoiceSchema,
        feature: v.pipe(
          v.partial(v.object({ desc: v.array(v.string()), name: v.string() })),
          v.description('Special feature granted to new characters of this background.'),
        ),
        flaws: ChoiceSchema,
        ideals: ChoiceSchema,
        language_options: ChoiceSchema,
        personality_traits: v.pipe(
          v.object({}),
          v.description('Choice of personality traits for this background.'),
        ),
        starting_equipment: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting equipment for all new characters of this background.'),
        ),
        starting_equipment_options: ChoiceSchema,
        starting_proficiencies: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting proficiencies for all new characters of this background.'),
        ),
      }),
    ),
  ]),
  v.description('`Background`\n'),
)

export type Background = v.InferOutput<typeof BackgroundSchema>

export const PrerequisiteSchema = v.pipe(
  v.partial(
    v.object({
      ability_score: APIReferenceSchema,
      minimum_score: v.pipe(v.number(), v.description('Minimum score to meet the prerequisite.')),
    }),
  ),
  v.description('`Prerequisite`\n'),
)

export type Prerequisite = v.InferOutput<typeof PrerequisiteSchema>

export const MulticlassingSchema = v.pipe(
  v.partial(
    v.object({
      prerequisite_options: v.pipe(
        v.array(ChoiceSchema),
        v.description('List of choices of prerequisites to meet for.'),
      ),
      prerequisites: v.pipe(
        v.array(PrerequisiteSchema),
        v.description('List of prerequisites that must be met.'),
      ),
      proficiencies: v.pipe(
        v.array(APIReferenceSchema),
        v.description('List of proficiencies available when multiclassing.'),
      ),
      proficiency_choices: v.pipe(
        v.array(ChoiceSchema),
        v.description('List of choices of proficiencies that are given when multiclassing.'),
      ),
    }),
  ),
  v.description('`Multiclassing`\n'),
)

export type Multiclassing = v.InferOutput<typeof MulticlassingSchema>

export const SpellcastingSchema = v.pipe(
  v.partial(
    v.object({
      info: v.pipe(
        v.array(
          v.partial(
            v.object({
              desc: v.pipe(v.array(v.string()), v.description('Feature description.')),
              name: v.pipe(v.string(), v.description('Feature name.')),
            }),
          ),
        ),
        v.description("Descriptions of the class' ability to cast spells."),
      ),
      level: v.pipe(
        v.number(),
        v.description('Level at which the class can start using its spellcasting abilities.'),
      ),
      spellcasting_ability: v.pipe(
        APIReferenceSchema,
        v.description('Reference to the `AbilityScore` used for spellcasting by the class.'),
      ),
    }),
  ),
  v.description('`Spellcasting`\n'),
)

export type Spellcasting = v.InferOutput<typeof SpellcastingSchema>

export const ClassSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        class_levels: v.pipe(v.string(), v.description('URL of the level resource for the class.')),
        hit_die: v.pipe(v.number(), v.description('Hit die of the class. (ex: 12 == 1d12).')),
        multi_classing: MulticlassingSchema,
        proficiencies: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of starting proficiencies for all new characters of this class.'),
        ),
        proficiency_choices: v.pipe(
          v.array(ChoiceSchema),
          v.description('List of choices of starting proficiencies.'),
        ),
        saving_throws: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Saving throws the class is proficient in.'),
        ),
        spellcasting: SpellcastingSchema,
        spells: v.pipe(v.string(), v.description('URL of the spell resource list for the class.')),
        starting_equipment: v.pipe(
          v.array(v.partial(v.object({ equipment: APIReferenceSchema, quantity: v.number() }))),
          v.description(
            'List of equipment and their quantities all players of the class start with.',
          ),
        ),
        starting_equipment_options: v.pipe(
          v.array(ChoiceSchema),
          v.description('List of choices of starting equipment.'),
        ),
        subclasses: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of all possible subclasses this class can specialize in.'),
        ),
      }),
    ),
  ]),
  v.description('`Class`\n'),
)

export type Class = v.InferOutput<typeof ClassSchema>

export const ClassLevelSchema = v.pipe(
  v.partial(
    v.object({
      ability_score_bonuses: v.pipe(
        v.number(),
        v.description('Total number of ability score bonuses gained, added from previous levels.'),
      ),
      class_specific: v.pipe(
        v.union([
          v.pipe(
            v.partial(
              v.object({
                brutal_critical_dice: v.number(),
                rage_count: v.number(),
                rage_damage_bonus: v.number(),
              }),
            ),
            v.description('Barbarian Class Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                bardic_inspiration_dice: v.number(),
                magical_secrets_max_5: v.number(),
                magical_secrets_max_7: v.number(),
                magical_secrets_max_9: v.number(),
                song_of_rest_die: v.number(),
              }),
            ),
            v.description('Bard Class Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({ channel_divinity_charges: v.number(), destroy_undead_cr: v.number() }),
            ),
            v.description('Cleric Class Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                wild_shape_fly: v.boolean(),
                wild_shape_max_cr: v.number(),
                wild_shape_swim: v.boolean(),
              }),
            ),
            v.description('Druid Class Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                action_surges: v.number(),
                extra_attacks: v.number(),
                indomitable_uses: v.number(),
              }),
            ),
            v.description('Fighter Class Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                ki_points: v.number(),
                martial_arts: v.partial(
                  v.object({ dice_count: v.number(), dice_value: v.number() }),
                ),
                unarmored_movement: v.number(),
              }),
            ),
            v.description('Monk Class Specific Features'),
          ),
          v.pipe(
            v.partial(v.object({ aura_range: v.number() })),
            v.description('Paladin Class Specific Features'),
          ),
          v.pipe(
            v.partial(v.object({ favored_enemies: v.number(), favored_terrain: v.number() })),
            v.description('Bard Ranger Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                sneak_attack: v.partial(
                  v.object({ dice_count: v.number(), dice_value: v.number() }),
                ),
              }),
            ),
            v.description('Bard Rogue Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                creating_spell_slots: v.array(
                  v.partial(
                    v.object({ sorcery_point_cost: v.number(), spell_slot_level: v.number() }),
                  ),
                ),
                metamagic_known: v.number(),
                sorcery_points: v.number(),
              }),
            ),
            v.description('Bard Sorcerer Specific Features'),
          ),
          v.pipe(
            v.partial(
              v.object({
                invocations_known: v.number(),
                mystic_arcanum_level_6: v.number(),
                mystic_arcanum_level_7: v.number(),
                mystic_arcanum_level_8: v.number(),
                mystic_arcanum_level_9: v.number(),
              }),
            ),
            v.description('Bard Warlock Specific Features'),
          ),
          v.pipe(
            v.partial(v.object({ arcane_recover_levels: v.number() })),
            v.description('Wizard Class Specific Features'),
          ),
        ]),
        v.description(
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
        ),
      ),
      features: v.pipe(
        v.array(APIReferenceSchema),
        v.description('Features automatically gained at this level.'),
      ),
      index: v.pipe(v.string(), v.description('Resource index for shorthand searching.')),
      level: v.pipe(v.number(), v.description('The number value for the current level object.')),
      prof_bonus: v.pipe(
        v.number(),
        v.description('Proficiency bonus for this class at the specified level.'),
      ),
      spellcasting: v.pipe(
        v.partial(
          v.object({
            cantrips_known: v.number(),
            spell_slots_level_1: v.number(),
            spell_slots_level_2: v.number(),
            spell_slots_level_3: v.number(),
            spell_slots_level_4: v.number(),
            spell_slots_level_5: v.number(),
            spell_slots_level_6: v.number(),
            spell_slots_level_7: v.number(),
            spell_slots_level_8: v.number(),
            spell_slots_level_9: v.number(),
            spells_known: v.number(),
          }),
        ),
        v.description('Summary of spells known at this level.'),
      ),
      url: v.pipe(v.string(), v.description('URL of the referenced resource.')),
    }),
  ),
  v.description('`ClassLevel`\n'),
)

export type ClassLevel = v.InferOutput<typeof ClassLevelSchema>

export const ConditionSchema = v.pipe(
  v.intersect([APIReferenceSchema, ResourceDescriptionSchema]),
  v.description('`Condition`\n'),
)

export type Condition = v.InferOutput<typeof ConditionSchema>

export const DamageAtCharacterLevelSchema = v.pipe(
  v.partial(v.object({ damage_at_character_level: v.any(), damage_type: APIReferenceSchema })),
  v.description("'Spell Damage'\n"),
)

export type DamageAtCharacterLevel = v.InferOutput<typeof DamageAtCharacterLevelSchema>

export const DamageAtSlotLevelSchema = v.pipe(
  v.partial(v.object({ damage_at_slot_level: v.any(), damage_type: APIReferenceSchema })),
  v.description("'Spell Damage'\n"),
)

export type DamageAtSlotLevel = v.InferOutput<typeof DamageAtSlotLevelSchema>

export const DamageTypeSchema = v.pipe(
  v.intersect([APIReferenceSchema, ResourceDescriptionSchema]),
  v.description('`DamageType`\n'),
)

export type DamageType = v.InferOutput<typeof DamageTypeSchema>

export const WeaponSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        category_range: v.pipe(
          v.string(),
          v.description('A combination of weapon_category and weapon_range.'),
        ),
        cost: CostSchema,
        damage: DamageSchema,
        equipment_category: APIReferenceSchema,
        properties: v.pipe(
          v.array(APIReferenceSchema),
          v.description('A list of the properties this weapon has.'),
        ),
        range: v.partial(
          v.object({
            long: v.pipe(v.number(), v.description("The weapon's long range in feet.")),
            normal: v.pipe(v.number(), v.description("The weapon's normal range in feet.")),
          }),
        ),
        two_handed_damage: DamageSchema,
        weapon_category: v.pipe(
          v.string(),
          v.description('The category of weapon this falls into.'),
        ),
        weapon_range: v.pipe(
          v.string(),
          v.description('Whether this is a Melee or Ranged weapon.'),
        ),
        weight: v.pipe(v.number(), v.description('How much the equipment weighs.')),
      }),
    ),
  ]),
  v.description('`Weapon`\n'),
)

export type Weapon = v.InferOutput<typeof WeaponSchema>

export const GearSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        cost: CostSchema,
        equipment_category: APIReferenceSchema,
        gear_category: APIReferenceSchema,
        weight: v.pipe(v.number(), v.description('How much the equipment weighs.')),
      }),
    ),
  ]),
  v.description('`Gear`\n'),
)

export type Gear = v.InferOutput<typeof GearSchema>

export const EquipmentPackSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        contents: v.pipe(
          v.array(APIReferenceSchema),
          v.description('The list of adventuring gear in the pack.'),
        ),
        cost: CostSchema,
        equipment_category: APIReferenceSchema,
        gear_category: APIReferenceSchema,
      }),
    ),
  ]),
  v.description('`EquipmentPack`\n'),
)

export type EquipmentPack = v.InferOutput<typeof EquipmentPackSchema>

export const EquipmentSchema = v.pipe(
  v.union([WeaponSchema, ArmorSchema, GearSchema, EquipmentPackSchema]),
  v.description('`Equipment`\n'),
)

export type Equipment = v.InferOutput<typeof EquipmentSchema>

export const EquipmentCategorySchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        equipment: v.pipe(
          v.array(APIReferenceSchema),
          v.description('A list of the equipment that falls into this category.'),
        ),
      }),
    ),
  ]),
  v.description('`EquipmentCategory`\n'),
)

export type EquipmentCategory = v.InferOutput<typeof EquipmentCategorySchema>

export const FeatSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        prerequisites: v.pipe(
          v.array(PrerequisiteSchema),
          v.description('An object of APIReferences to ability scores and minimum scores.'),
        ),
      }),
    ),
  ]),
  v.description('`Feat`\n'),
)

export type Feat = v.InferOutput<typeof FeatSchema>

export const FeatureSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        class: APIReferenceSchema,
        feature_specific: v.pipe(v.any(), v.description('Information specific to this feature.')),
        level: v.pipe(v.number(), v.description('The level this feature is gained.')),
        parent: APIReferenceSchema,
        prerequisites: v.pipe(
          v.array(
            v.union([
              v.partial(v.object({ level: v.number(), type: v.string() })),
              v.partial(v.object({ feature: v.string(), type: v.string() })),
              v.partial(v.object({ spell: v.string(), type: v.string() })),
            ]),
          ),
          v.description('The prerequisites for this feature.'),
          v.metadata({
            examples: [
              [
                { level: 3, type: 'level' },
                { feature: 'martial-archetype', type: 'feature' },
                { spell: 'shield', type: 'spell' },
              ],
            ],
          }),
        ),
        subclass: APIReferenceSchema,
      }),
    ),
  ]),
  v.description('`Feature`\n'),
)

export type Feature = v.InferOutput<typeof FeatureSchema>

export const LanguageSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        desc: v.pipe(v.string(), v.description('Brief description of the language.')),
        script: v.pipe(v.string(), v.description('Script used for writing in the language.')),
        type: v.picklist(['Standard', 'Exotic']),
        typical_speakers: v.pipe(
          v.array(v.string()),
          v.description('List of races that tend to speak the language.'),
        ),
      }),
    ),
  ]),
  v.description('`Language`\n'),
)

export type Language = v.InferOutput<typeof LanguageSchema>

export const MagicItemSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        equipment_category: APIReferenceSchema,
        rarity: v.partial(
          v.object({
            name: v.pipe(
              v.picklist([
                'Varies',
                'Common',
                'Uncommon',
                'Rare',
                'Very Rare',
                'Legendary',
                'Artifact',
              ]),
              v.description('The rarity of the item.'),
            ),
          }),
        ),
        variant: v.pipe(v.boolean(), v.description('Whether this is a variant or not')),
        variants: v.array(APIReferenceSchema),
      }),
    ),
  ]),
  v.description('`MagicItem`\n'),
)

export type MagicItem = v.InferOutput<typeof MagicItemSchema>

export const MagicSchoolSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({ desc: v.pipe(v.string(), v.description('Brief description of the resource.')) }),
    ),
  ]),
  v.description('`MagicSchool`\n'),
)

export type MagicSchool = v.InferOutput<typeof MagicSchoolSchema>

export const MonsterSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        charisma: v.pipe(
          v.number(),
          v.description("A monster's ability to charm or intimidate a player."),
        ),
        constitution: v.pipe(v.number(), v.description('How sturdy a monster is."')),
        dexterity: v.pipe(
          v.number(),
          v.description("The monster's ability for swift movement or stealth"),
        ),
        intelligence: v.pipe(
          v.number(),
          v.description("The monster's ability to outsmart a player."),
        ),
        strength: v.pipe(v.number(), v.description('How hard a monster can hit a player.')),
        wisdom: v.pipe(
          v.number(),
          v.description("A monster's ability to ascertain the player's plan."),
        ),
      }),
    ),
    v.partial(
      v.object({
        actions: v.pipe(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  action_options: ChoiceSchema,
                  actions: v.array(
                    v.partial(
                      v.object({
                        action_name: v.string(),
                        count: v.number(),
                        type: v.picklist(['melee', 'ranged', 'ability', 'magic']),
                      }),
                    ),
                  ),
                  attack_bonus: v.number(),
                  attacks: v.array(
                    v.partial(
                      v.object({
                        damage: v.lazy(
                          () =>
                            Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                        ),
                        dc: DCSchema,
                        name: v.string(),
                      }),
                    ),
                  ),
                  damage: v.array(
                    v.pipe(
                      v.partial(
                        v.object({
                          damage_dice: v.pipe(
                            v.pipe(v.string(), v.regex(/^\d+d\d+(\+\d+)?$/)),
                            v.metadata({ examples: ['2d6+5'] }),
                          ),
                          damage_type: APIReferenceSchema,
                        }),
                      ),
                      v.description('Damage type and dice associated with a particular attack.'),
                    ),
                  ),
                  dc: DCSchema,
                  desc: v.string(),
                  multiattack_type: v.string(),
                  name: v.string(),
                  options: ChoiceSchema,
                }),
              ),
              v.description(
                'Action available to a `Monster` in addition to the standard creature actions.',
              ),
            ),
          ),
          v.description(
            'A list of actions that are available to the monster to take during combat.',
          ),
        ),
        alignments: v.pipe(
          v.picklist([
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
          ]),
          v.description("A creature's general moral and personal attitudes."),
        ),
        armor_class: v.pipe(
          v.array(
            v.pipe(
              v.union([
                v.partial(
                  v.object({ desc: v.string(), type: v.literal('dex'), value: v.number() }),
                ),
                v.partial(
                  v.object({ desc: v.string(), type: v.literal('natural'), value: v.number() }),
                ),
                v.partial(
                  v.object({
                    armor: v.array(APIReferenceSchema),
                    desc: v.string(),
                    type: v.literal('armor'),
                    value: v.number(),
                  }),
                ),
                v.partial(
                  v.object({
                    desc: v.string(),
                    spell: APIReferenceSchema,
                    type: v.literal('spell'),
                    value: v.number(),
                  }),
                ),
                v.partial(
                  v.object({
                    condition: APIReferenceSchema,
                    desc: v.string(),
                    type: v.literal('condition'),
                    value: v.number(),
                  }),
                ),
              ]),
              v.description('The armor class of a monster.'),
            ),
          ),
          v.description('The difficulty for a player to successfully deal damage to a monster.'),
        ),
        challenge_rating: v.pipe(
          v.pipe(v.number(), v.minValue(0), v.maxValue(21)),
          v.description(
            "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
          ),
        ),
        condition_immunities: v.pipe(
          v.array(APIReferenceSchema),
          v.description('A list of conditions that a monster is immune to.'),
        ),
        damage_immunities: v.pipe(
          v.array(v.string()),
          v.description('A list of damage types that a monster will take double damage from.'),
        ),
        damage_resistances: v.pipe(
          v.array(v.string()),
          v.description('A list of damage types that a monster will take half damage from.'),
        ),
        damage_vulnerabilities: v.pipe(
          v.array(v.string()),
          v.description('A list of damage types that a monster will take double damage from.'),
        ),
        forms: v.pipe(
          v.array(APIReferenceSchema),
          v.description(
            'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
          ),
        ),
        hit_dice: v.pipe(
          v.string(),
          v.description(
            'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
          ),
        ),
        hit_points: v.pipe(
          v.number(),
          v.description(
            'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
          ),
        ),
        hit_points_roll: v.pipe(
          v.string(),
          v.description(
            "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
          ),
        ),
        image: v.pipe(v.string(), v.description('The image url of the monster.')),
        languages: v.pipe(v.string(), v.description('The languages a monster is able to speak.')),
        legendary_actions: v.pipe(
          v.array(v.unknown()),
          v.description(
            'A list of legendary actions that are available to the monster to take during combat.',
          ),
        ),
        proficiencies: v.pipe(
          v.array(v.partial(v.object({ proficiency: APIReferenceSchema, value: v.number() }))),
          v.description('A list of proficiencies of a monster.'),
        ),
        reactions: v.pipe(
          v.array(v.unknown()),
          v.description(
            'A list of reactions that is available to the monster to take during combat.',
          ),
        ),
        senses: v.pipe(
          v.partial(
            v.object({
              blindsight: v.pipe(
                v.string(),
                v.description(
                  'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
                ),
              ),
              darkvision: v.pipe(
                v.string(),
                v.description(
                  'A monster with darkvision can see in the dark within a specific radius.',
                ),
              ),
              passive_perception: v.pipe(
                v.number(),
                v.description("The monster's passive perception (wisdom) score."),
              ),
              tremorsense: v.pipe(
                v.string(),
                v.description(
                  'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
                ),
              ),
              truesight: v.pipe(
                v.string(),
                v.description(
                  'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
                ),
              ),
            }),
          ),
          v.description(
            'Monsters typically have a passive perception but they might also have other senses to detect players.',
          ),
        ),
        size: v.pipe(
          v.picklist(['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan']),
          v.description('The size of the monster ranging from Tiny to Gargantuan."'),
        ),
        special_abilities: v.pipe(
          v.array(
            v.partial(
              v.object({
                attack_bonus: v.number(),
                damage: v.array(
                  v.lazy(
                    () =>
                      Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                  ),
                ),
                dc: DCSchema,
                desc: v.string(),
                name: v.string(),
                spellcasting: v.partial(
                  v.object({
                    ability: APIReferenceSchema,
                    components_required: v.array(v.string()),
                    dc: v.number(),
                    modifier: v.number(),
                    school: v.string(),
                    slots: v.record(v.string(), v.number()),
                    spells: v.array(
                      v.partial(
                        v.object({
                          level: v.number(),
                          name: v.string(),
                          url: v.string(),
                          usage: v.lazy(
                            () =>
                              Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesSpecialAbilitiesItemsPropertiesUsage,
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
                usage: v.partial(
                  v.object({
                    rest_types: v.array(v.string()),
                    times: v.number(),
                    type: v.picklist([
                      'at will',
                      'per day',
                      'recharge after rest',
                      'recharge on roll',
                    ]),
                  }),
                ),
              }),
            ),
          ),
          v.description("A list of the monster's special abilities."),
        ),
        speed: v.pipe(
          v.partial(
            v.object({
              burrow: v.pipe(
                v.string(),
                v.description(
                  'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
                ),
              ),
              climb: v.pipe(
                v.string(),
                v.description(
                  'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
                ),
              ),
              fly: v.pipe(
                v.string(),
                v.description(
                  'A monster that has a flying speed can use all or part of its movement to fly.',
                ),
              ),
              swim: v.pipe(
                v.string(),
                v.description(
                  'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
                ),
              ),
              walk: v.pipe(
                v.string(),
                v.description(
                  'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
                ),
              ),
            }),
          ),
          v.description('Speed for a monster determines how fast it can move per turn.'),
        ),
        subtype: v.pipe(
          v.string(),
          v.description('The sub-category of a monster used for classification of monsters."'),
        ),
        type: v.pipe(v.string(), v.description('The type of monster.')),
        xp: v.pipe(
          v.number(),
          v.description(
            'The number of experience points (XP) a monster is worth is based on its challenge rating.',
          ),
        ),
      }),
    ),
  ]),
  v.description('`Monster`\n'),
)

export type Monster = v.InferOutput<typeof MonsterSchema>

export const ProficiencySchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        classes: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Classes that start with this proficiency.'),
        ),
        races: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Races that start with this proficiency.'),
        ),
        reference: v.pipe(
          APIReferenceSchema,
          v.description('`APIReference` to the full description of the related resource.\n'),
        ),
        type: v.pipe(v.string(), v.description('The general category of the proficiency.')),
      }),
    ),
  ]),
  v.description('`Proficiency`\n'),
)

export type Proficiency = v.InferOutput<typeof ProficiencySchema>

export const RaceSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        ability_bonuses: v.pipe(
          v.array(AbilityBonusSchema),
          v.description('Racial bonuses to ability scores.'),
        ),
        age: v.pipe(
          v.string(),
          v.description('Flavor description of possible ages for this race.'),
        ),
        alignment: v.pipe(
          v.string(),
          v.description('Flavor description of likely alignments this race takes.'),
        ),
        language_desc: v.pipe(
          v.string(),
          v.description('Flavor description of the languages this race knows.'),
        ),
        languages: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting languages for all new characters of this race.'),
        ),
        size: v.pipe(v.string(), v.description('Size class of this race.')),
        size_description: v.pipe(
          v.string(),
          v.description('Flavor description of height and weight for this race.'),
        ),
        speed: v.pipe(
          v.number(),
          v.description('Base move speed for this race (in feet per round).'),
        ),
        starting_proficiencies: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting proficiencies for all new characters of this race.'),
        ),
        starting_proficiency_options: v.pipe(
          ChoiceSchema,
          v.description('Starting proficiency options for all new characters of this race.'),
        ),
        subraces: v.pipe(
          v.array(APIReferenceSchema),
          v.description('All possible subraces that this race includes.'),
        ),
        traits: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Racial traits that provide benefits to its members.'),
        ),
      }),
    ),
  ]),
  v.description('`Race`\n'),
)

export type Race = v.InferOutput<typeof RaceSchema>

export const RuleSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        desc: v.pipe(v.string(), v.description('Description of the rule.')),
        subsections: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of sections for each subheading underneath the rule in the SRD.'),
        ),
      }),
    ),
  ]),
  v.description('`Rule`\n'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const RuleSectionSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(v.object({ desc: v.pipe(v.string(), v.description('Description of the rule.')) })),
  ]),
  v.description('`RuleSection`\n'),
)

export type RuleSection = v.InferOutput<typeof RuleSectionSchema>

export const SkillSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(v.object({ ability_score: APIReferenceSchema })),
  ]),
  v.description('`Skill`\n'),
)

export type Skill = v.InferOutput<typeof SkillSchema>

export const SpellSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        area_of_effect: AreaOfEffectSchema,
        attack_type: v.pipe(v.string(), v.description('Attack type of the spell.')),
        casting_time: v.pipe(
          v.string(),
          v.description('How long it takes for the spell to activate.'),
        ),
        classes: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of classes that are able to learn the spell.'),
        ),
        components: v.pipe(
          v.array(v.picklist(['V', 'S', 'M'])),
          v.description(
            'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
          ),
        ),
        concentration: v.pipe(
          v.boolean(),
          v.description('Determines if a spell needs concentration to persist.'),
        ),
        damage: v.union([DamageAtCharacterLevelSchema, DamageAtSlotLevelSchema]),
        duration: v.pipe(v.string(), v.description('How long the spell effect lasts.')),
        higher_level: v.pipe(
          v.array(v.string()),
          v.description('List of descriptions for casting the spell at higher levels.'),
        ),
        level: v.pipe(v.number(), v.description('Level of the spell.')),
        material: v.pipe(v.string(), v.description('Material component for the spell to be cast.')),
        range: v.pipe(v.string(), v.description('Range of the spell, usually expressed in feet.')),
        ritual: v.pipe(
          v.boolean(),
          v.description('Determines if a spell can be cast in a 10-min(in-game) ritual.'),
        ),
        school: v.pipe(APIReferenceSchema, v.description('Magic school this spell belongs to.')),
        subclasses: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of subclasses that have access to the spell.'),
        ),
      }),
    ),
  ]),
  v.description('`Spell`\n'),
)

export type Spell = v.InferOutput<typeof SpellSchema>

export const SpellPrerequisiteSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(v.object({ type: v.pipe(v.string(), v.description('The type of prerequisite.')) })),
  ]),
  v.description('`SpellPrerequisite`\n'),
)

export type SpellPrerequisite = v.InferOutput<typeof SpellPrerequisiteSchema>

export const SubclassSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        class: APIReferenceSchema,
        spells: v.array(
          v.partial(
            v.object({
              prerequisites: v.array(SpellPrerequisiteSchema),
              spell: APIReferenceSchema,
            }),
          ),
        ),
        subclass_flavor: v.pipe(
          v.string(),
          v.description('Lore-friendly flavor text for a classes respective subclass.'),
        ),
        subclass_levels: v.pipe(
          v.string(),
          v.description('Resource url that shows the subclass level progression.'),
        ),
      }),
    ),
  ]),
  v.description('`Subclass`\n'),
)

export type Subclass = v.InferOutput<typeof SubclassSchema>

export const SubclassLevelSchema = v.pipe(
  v.partial(
    v.object({
      ability_score_bonuses: v.pipe(
        v.number(),
        v.description('Total number of ability score bonuses gained, added from previous levels.'),
      ),
      classspecific: v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
        ),
      ),
      features: v.pipe(
        v.array(APIReferenceSchema),
        v.description('List of features gained at this level.'),
      ),
      index: v.pipe(v.string(), v.description('Resource index for shorthand searching.')),
      level: v.pipe(v.number(), v.description('Number value for the current level object.')),
      prof_bonus: v.pipe(
        v.number(),
        v.description('Proficiency bonus for this class at the specified level.'),
      ),
      spellcasting: v.pipe(
        v.partial(
          v.object({
            cantrips_known: v.number(),
            spell_slots_level_1: v.number(),
            spell_slots_level_2: v.number(),
            spell_slots_level_3: v.number(),
            spell_slots_level_4: v.number(),
            spell_slots_level_5: v.number(),
            spell_slots_level_6: v.number(),
            spell_slots_level_7: v.number(),
            spell_slots_level_8: v.number(),
            spell_slots_level_9: v.number(),
            spells_known: v.number(),
          }),
        ),
        v.description('Summary of spells known at this level.'),
      ),
      url: v.pipe(v.string(), v.description('URL of the referenced resource.')),
    }),
  ),
  v.description('`SubclassLevel`\n'),
)

export type SubclassLevel = v.InferOutput<typeof SubclassLevelSchema>

export const SubclassLevelResourceSchema = v.partial(
  v.object({
    class: APIReferenceSchema,
    features: v.array(APIReferenceSchema),
    index: v.string(),
    level: v.number(),
    subclass: APIReferenceSchema,
    url: v.string(),
  }),
)

export type SubclassLevelResource = v.InferOutput<typeof SubclassLevelResourceSchema>

export const SubraceSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    v.partial(
      v.object({
        ability_bonuses: v.pipe(
          v.array(AbilityBonusSchema),
          v.description('Additional ability bonuses for the subrace.'),
        ),
        desc: v.pipe(v.string(), v.description('Description of the subrace.')),
        language_options: v.pipe(
          ChoiceSchema,
          v.description('Starting languages to choose from for the subrace.'),
        ),
        languages: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting languages for all new characters of the subrace.'),
        ),
        race: v.pipe(APIReferenceSchema, v.description('Parent race for the subrace.')),
        racial_traits: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of traits that for the subrace.'),
        ),
        starting_proficiencies: v.pipe(
          v.array(APIReferenceSchema),
          v.description('Starting proficiencies for all new characters of the subrace.'),
        ),
      }),
    ),
  ]),
  v.description('`Subrace`\n'),
)

export type Subrace = v.InferOutput<typeof SubraceSchema>

export const TraitSchema = v.pipe(
  v.intersect([
    APIReferenceSchema,
    ResourceDescriptionSchema,
    v.partial(
      v.object({
        language_options: ChoiceSchema,
        proficiencies: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of `Proficiencies` this trait grants.'),
        ),
        proficiency_choices: ChoiceSchema,
        races: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of `Races` that have access to the trait.'),
        ),
        subraces: v.pipe(
          v.array(APIReferenceSchema),
          v.description('List of `Subraces` that have access to the trait.'),
        ),
        trait_specific: v.pipe(
          v.union([
            ChoiceSchema,
            ChoiceSchema,
            v.partial(
              v.object({
                'breath-weapon': v.pipe(
                  v.partial(
                    v.object({
                      area_of_effect: AreaOfEffectSchema,
                      damage: v.partial(
                        v.object({
                          damage_at_character_level: v.record(v.string(), v.string()),
                          damage_type: APIReferenceSchema,
                        }),
                      ),
                      dc: DCSchema,
                      desc: v.string(),
                      name: v.string(),
                      usage: v.pipe(
                        v.partial(v.object({ times: v.number(), type: v.string() })),
                        v.description('Description of the usage constraints of this action.'),
                      ),
                    }),
                  ),
                  v.description('The breath weapon action associated with a draconic ancestry.'),
                ),
                'damage-type': v.pipe(
                  APIReferenceSchema,
                  v.description('A damage type associated with this trait.'),
                ),
              }),
            ),
          ]),
          v.description('Information specific to this trait'),
        ),
      }),
    ),
  ]),
  v.description('`Trait`\n'),
)

export type Trait = v.InferOutput<typeof TraitSchema>

export const WeaponPropertySchema = v.pipe(
  v.intersect([APIReferenceSchema, ResourceDescriptionSchema]),
  v.description('WeaponProperty'),
)

export type WeaponProperty = v.InferOutput<typeof WeaponPropertySchema>

export const ErrorResponseSchema = v.object({ error: v.string() })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const AbilityScoreIndexParamsSchema = v.pipe(
  v.picklist(['cha', 'con', 'dex', 'int', 'str', 'wis']),
  v.metadata({ examples: ['cha'] }),
)
export const AlignmentIndexParamsSchema = v.pipe(
  v.picklist([
    'chaotic-neutral',
    'chaotic-evil',
    'chaotic-good',
    'lawful-neutral',
    'lawful-evil',
    'lawful-good',
    'neutral',
    'neutral-evil',
    'neutral-good',
  ]),
  v.metadata({ examples: ['chaotic-neutral'] }),
)
export const BackgroundIndexParamsSchema = v.pipe(
  v.literal('acolyte'),
  v.metadata({ examples: ['acolyte'] }),
)
export const BaseEndpointIndexParamsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['ability-scores'] }),
)
export const ChallengeRatingFilterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  ),
)
export const ClassIndexParamsSchema = v.pipe(
  v.picklist([
    'barbarian',
    'bard',
    'cleric',
    'druid',
    'fighter',
    'monk',
    'paladin',
    'ranger',
    'rogue',
    'sorcerer',
    'warlock',
    'wizard',
  ]),
  v.metadata({ examples: ['paladin'] }),
)
export const ClassLevelParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 0, maximum: 20 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(0),
    v.maxValue(20),
  ),
  v.metadata({ examples: [3] }),
)
export const ConditionIndexParamsSchema = v.pipe(
  v.picklist([
    'blinded',
    'charmed',
    'deafened',
    'exhaustion',
    'frightened',
    'grappled',
    'incapacitated',
    'invisible',
    'paralyzed',
    'petrified',
    'poisoned',
    'prone',
    'restrained',
    'stunned',
    'unconscious',
  ]),
  v.metadata({ examples: ['blinded'] }),
)
export const DamageTypeIndexParamsSchema = v.pipe(
  v.picklist([
    'acid',
    'bludgeoning',
    'cold',
    'fire',
    'force',
    'lightning',
    'necrotic',
    'piercing',
    'poison',
    'psychic',
    'radiant',
    'slashing',
    'thunder',
  ]),
  v.metadata({ examples: ['acid'] }),
)
export const EquipmentIndexParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['club'] }))
export const FeatureIndexParamsSchema = v.string()
export const LanguageIndexParamsSchema = v.pipe(
  v.picklist([
    'abyssal',
    'celestial',
    'common',
    'deep-speech',
    'draconic',
    'dwarvish',
    'elvish',
    'giant',
    'gnomish',
    'goblin',
    'halfling',
    'infernal',
    'orc',
    'primordial',
    'sylvan',
    'undercommon',
  ]),
  v.metadata({ examples: ['abyssal'] }),
)
export const LevelFilterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  ),
)
export const LevelsSubclassFilterParamsSchema = v.string()
export const MagicSchoolIndexParamsSchema = v.pipe(
  v.picklist([
    'abjuration',
    'conjuration',
    'divination',
    'enchantment',
    'evocation',
    'illusion',
    'necromancy',
    'transmutation',
  ]),
  v.metadata({ examples: ['abjuration'] }),
)
export const MonsterIndexParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['aboleth'] }))
export const ProficiencyIndexParamsSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['medium-armor'] }),
)
export const RaceIndexParamsSchema = v.pipe(
  v.picklist([
    'dragonborn',
    'dwarf',
    'elf',
    'gnome',
    'half-elf',
    'half-orc',
    'halfling',
    'human',
    'tiefling',
  ]),
  v.metadata({ examples: ['elf'] }),
)
export const RuleIndexParamsSchema = v.pipe(
  v.picklist([
    'adventuring',
    'appendix',
    'combat',
    'equipment',
    'spellcasting',
    'using-ability-scores',
  ]),
  v.metadata({ examples: ['adventuring'] }),
)
export const RuleSectionIndexParamsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['traps'] }),
)
export const SchoolFilterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
  v.array(v.string()),
)
export const SkillIndexParamsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['nature'] }),
)
export const SpellIndexParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['sacred-flame'] }))
export const SpellLevelParamsSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
    v.metadata({ type: 'number', minimum: 1, maximum: 9 }),
    v.transform((input) => Number(input)),
    v.number(),
    v.finite(),
    v.minValue(1),
    v.maxValue(9),
  ),
  v.metadata({ examples: [4] }),
)
export const SubclassIndexParamsSchema = v.pipe(
  v.picklist([
    'berserker',
    'champion',
    'devotion',
    'draconic',
    'evocation',
    'fiend',
    'hunter',
    'land',
    'life',
    'lore',
    'open-hand',
    'thief',
  ]),
  v.metadata({ examples: ['fiend'] }),
)
export const SubraceIndexParamsSchema = v.pipe(
  v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
  v.metadata({ examples: ['hill-dwarf'] }),
)
export const TraitIndexParamsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['trance'] }),
)
export const WeaponPropertyIndexParamsSchema = v.pipe(
  v.picklist([
    'ammunition',
    'finesse',
    'heavy',
    'light',
    'loading',
    'monk',
    'reach',
    'special',
    'thrown',
    'two-handed',
    'versatile',
  ]),
  v.metadata({ examples: ['ammunition'] }),
)

export const getApiHandler = defineHandler({ response: v.record(v.string(), v.string()) })

export const getApiAbilityScoresIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist(['cha', 'con', 'dex', 'int', 'str', 'wis']),
      v.metadata({ examples: ['cha'] }),
    ),
  }),
  response: AbilityScoreSchema,
})

export const getApiAlignmentsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'chaotic-neutral',
        'chaotic-evil',
        'chaotic-good',
        'lawful-neutral',
        'lawful-evil',
        'lawful-good',
        'neutral',
        'neutral-evil',
        'neutral-good',
      ]),
      v.metadata({ examples: ['chaotic-neutral'] }),
    ),
  }),
  response: AlignmentSchema,
})

export const getApiBackgroundsIndexHandler = defineHandler({
  param: v.object({ index: v.pipe(v.literal('acolyte'), v.metadata({ examples: ['acolyte'] })) }),
  response: BackgroundSchema,
})

export const getApiClassesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: ClassSchema,
})

export const getApiClassesIndexFeaturesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexLevelsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  query: v.partial(v.object({ subclass: v.string() })),
  response: v.array(ClassLevelSchema),
})

export const getApiClassesIndexLevelsClassLevelHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
    class_level: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 0, maximum: 20 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(0),
        v.maxValue(20),
      ),
      v.metadata({ examples: [3] }),
    ),
  }),
  response: ClassLevelSchema,
})

export const getApiClassesIndexLevelsClassLevelFeaturesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
    class_level: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 0, maximum: 20 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(0),
        v.maxValue(20),
      ),
      v.metadata({ examples: [3] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexLevelsSpellLevelSpellsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
    spell_level: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number', minimum: 1, maximum: 9 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
        v.minValue(1),
        v.maxValue(9),
      ),
      v.metadata({ examples: [4] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexMultiClassingHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: MulticlassingSchema,
})

export const getApiClassesIndexProficienciesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexSpellcastingHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: SpellcastingSchema,
})

export const getApiClassesIndexSpellsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexSubclassesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'barbarian',
        'bard',
        'cleric',
        'druid',
        'fighter',
        'monk',
        'paladin',
        'ranger',
        'rogue',
        'sorcerer',
        'warlock',
        'wizard',
      ]),
      v.metadata({ examples: ['paladin'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiConditionsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'blinded',
        'charmed',
        'deafened',
        'exhaustion',
        'frightened',
        'grappled',
        'incapacitated',
        'invisible',
        'paralyzed',
        'petrified',
        'poisoned',
        'prone',
        'restrained',
        'stunned',
        'unconscious',
      ]),
      v.metadata({ examples: ['blinded'] }),
    ),
  }),
  response: ConditionSchema,
})

export const getApiDamageTypesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'acid',
        'bludgeoning',
        'cold',
        'fire',
        'force',
        'lightning',
        'necrotic',
        'piercing',
        'poison',
        'psychic',
        'radiant',
        'slashing',
        'thunder',
      ]),
      v.metadata({ examples: ['acid'] }),
    ),
  }),
  response: DamageTypeSchema,
})

export const getApiEquipmentCategoriesIndexHandler = defineHandler({
  param: v.object({ index: v.string() }),
  response: EquipmentCategorySchema,
})

export const getApiEquipmentIndexHandler = defineHandler({
  param: v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['club'] })) }),
  response: EquipmentSchema,
})

export const getApiFeatsIndexHandler = defineHandler({
  param: v.object({ index: v.literal('grappler') }),
  response: FeatSchema,
})

export const getApiFeaturesIndexHandler = defineHandler({
  param: v.object({ index: v.string() }),
  response: FeatureSchema,
})

export const getApiLanguagesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'abyssal',
        'celestial',
        'common',
        'deep-speech',
        'draconic',
        'dwarvish',
        'elvish',
        'giant',
        'gnomish',
        'goblin',
        'halfling',
        'infernal',
        'orc',
        'primordial',
        'sylvan',
        'undercommon',
      ]),
      v.metadata({ examples: ['abyssal'] }),
    ),
  }),
  response: LanguageSchema,
})

export const getApiMagicItemsIndexHandler = defineHandler({
  param: v.object({ index: v.string() }),
  response: MagicItemSchema,
})

export const getApiMagicSchoolsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'abjuration',
        'conjuration',
        'divination',
        'enchantment',
        'evocation',
        'illusion',
        'necromancy',
        'transmutation',
      ]),
      v.metadata({ examples: ['abjuration'] }),
    ),
  }),
  response: MagicSchoolSchema,
})

export const getApiMonstersHandler = defineHandler({
  query: v.partial(
    v.object({
      challenge_rating: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
    }),
  ),
  response: APIReferenceListSchema,
})

export const getApiMonstersIndexHandler = defineHandler({
  param: v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['aboleth'] })) }),
  response: MonsterSchema,
})

export const getApiProficienciesIndexHandler = defineHandler({
  param: v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['medium-armor'] })) }),
  response: ProficiencySchema,
})

export const getApiRacesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]),
      v.metadata({ examples: ['elf'] }),
    ),
  }),
  response: RaceSchema,
})

export const getApiRacesIndexProficienciesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]),
      v.metadata({ examples: ['elf'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiRacesIndexSubracesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]),
      v.metadata({ examples: ['elf'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiRacesIndexTraitsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]),
      v.metadata({ examples: ['elf'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiRuleSectionsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['traps'] }),
    ),
  }),
  response: RuleSectionSchema,
})

export const getApiRulesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'adventuring',
        'appendix',
        'combat',
        'equipment',
        'spellcasting',
        'using-ability-scores',
      ]),
      v.metadata({ examples: ['adventuring'] }),
    ),
  }),
  response: RuleSchema,
})

export const getApiSkillsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['nature'] }),
    ),
  }),
  response: SkillSchema,
})

export const getApiSpellsHandler = defineHandler({
  query: v.partial(
    v.object({
      level: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      school: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: APIReferenceListSchema,
})

export const getApiSpellsIndexHandler = defineHandler({
  param: v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['sacred-flame'] })) }),
  response: SpellSchema,
})

export const getApiSubclassesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'berserker',
        'champion',
        'devotion',
        'draconic',
        'evocation',
        'fiend',
        'hunter',
        'land',
        'life',
        'lore',
        'open-hand',
        'thief',
      ]),
      v.metadata({ examples: ['fiend'] }),
    ),
  }),
  response: SubclassSchema,
})

export const getApiSubclassesIndexFeaturesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'berserker',
        'champion',
        'devotion',
        'draconic',
        'evocation',
        'fiend',
        'hunter',
        'land',
        'life',
        'lore',
        'open-hand',
        'thief',
      ]),
      v.metadata({ examples: ['fiend'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubclassesIndexLevelsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'berserker',
        'champion',
        'devotion',
        'draconic',
        'evocation',
        'fiend',
        'hunter',
        'land',
        'life',
        'lore',
        'open-hand',
        'thief',
      ]),
      v.metadata({ examples: ['fiend'] }),
    ),
  }),
  response: v.array(SubclassLevelResourceSchema),
})

export const getApiSubclassesIndexLevelsSubclassLevelHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'berserker',
        'champion',
        'devotion',
        'draconic',
        'evocation',
        'fiend',
        'hunter',
        'land',
        'life',
        'lore',
        'open-hand',
        'thief',
      ]),
      v.metadata({ examples: ['fiend'] }),
    ),
    subclass_level: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(20),
    ),
  }),
  response: SubclassLevelSchema,
})

export const getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'berserker',
        'champion',
        'devotion',
        'draconic',
        'evocation',
        'fiend',
        'hunter',
        'land',
        'life',
        'lore',
        'open-hand',
        'thief',
      ]),
      v.metadata({ examples: ['fiend'] }),
    ),
    subclass_level: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 0, maximum: 20 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(0),
      v.maxValue(20),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubracesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
      v.metadata({ examples: ['hill-dwarf'] }),
    ),
  }),
  response: SubraceSchema,
})

export const getApiSubracesIndexProficienciesHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
      v.metadata({ examples: ['hill-dwarf'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubracesIndexTraitsHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
      v.metadata({ examples: ['hill-dwarf'] }),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiTraitsIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['trance'] }),
    ),
  }),
  response: TraitSchema,
})

export const getApiWeaponPropertiesIndexHandler = defineHandler({
  param: v.object({
    index: v.pipe(
      v.picklist([
        'ammunition',
        'finesse',
        'heavy',
        'light',
        'loading',
        'monk',
        'reach',
        'special',
        'thrown',
        'two-handed',
        'versatile',
      ]),
      v.metadata({ examples: ['ammunition'] }),
    ),
  }),
  response: WeaponPropertySchema,
})

export const getApiEndpointHandler = defineHandler({
  param: v.object({
    endpoint: v.pipe(
      v.picklist([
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
      ]),
      v.metadata({ examples: ['ability-scores'] }),
    ),
  }),
  response: APIReferenceListSchema,
})
