import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIReferenceSchema = z
  .object({
    index: z
      .string()
      .meta({ description: 'Resource index for shorthand searching.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of the referenced resource.' }).exactOptional(),
    url: z.string().meta({ description: 'URL of the referenced resource.' }).exactOptional(),
  })
  .meta({ description: '`APIReference`\n' })

export type APIReference = z.infer<typeof APIReferenceSchema>

export const APIReferenceListSchema = z
  .object({
    count: z.number().meta({ description: 'Total number of resources available.' }).exactOptional(),
    results: z.array(APIReferenceSchema).exactOptional(),
  })
  .meta({ description: '`APIReferenceList`\n' })

export type APIReferenceList = z.infer<typeof APIReferenceListSchema>

export const AbilityBonusSchema = z.object({
  ability_score: APIReferenceSchema.exactOptional(),
  bonus: z.number().meta({ description: 'Bonus amount for this ability score.' }).exactOptional(),
})

export type AbilityBonus = z.infer<typeof AbilityBonusSchema>

export const ResourceDescriptionSchema = z.object({
  desc: z.array(z.string()).meta({ description: 'Description of the resource.' }).exactOptional(),
})

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const AbilityScoreSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      full_name: z
        .string()
        .meta({ description: 'Full name of the ability score.' })
        .exactOptional(),
      skills: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of skills that use this ability score.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`AbilityScore`\n' })

export type AbilityScore = z.infer<typeof AbilityScoreSchema>

export const AlignmentSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      abbreviation: z
        .string()
        .meta({ description: 'Abbreviation/initials/acronym for the alignment.' })
        .exactOptional(),
      desc: z.string().meta({ description: 'Brief description of the resource.' }).exactOptional(),
    }),
  )
  .meta({ description: '`Alignment`\n' })

export type Alignment = z.infer<typeof AlignmentSchema>

export const AreaOfEffectSchema = z.object({
  size: z.number().exactOptional(),
  type: z.enum(['sphere', 'cone', 'cylinder', 'line', 'cube']).exactOptional(),
})

export type AreaOfEffect = z.infer<typeof AreaOfEffectSchema>

export const CostSchema = z
  .object({
    quantity: z.number().meta({ description: 'Numerical amount of coins.' }).exactOptional(),
    unit: z.string().meta({ description: 'Unit of coinage.' }).exactOptional(),
  })
  .meta({ description: '`Cost`\n' })

export type Cost = z.infer<typeof CostSchema>

export const ArmorSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      armor_category: z
        .string()
        .meta({ description: 'The category of armor this falls into.' })
        .exactOptional(),
      armor_class: z
        .record(z.string(), z.string())
        .meta({ description: 'Details on how to calculate armor class.' })
        .exactOptional(),
      cost: CostSchema.exactOptional(),
      equipment_category: APIReferenceSchema.exactOptional(),
      stealth_disadvantage: z
        .boolean()
        .meta({ description: 'Whether the armor gives disadvantage for Stealth.' })
        .exactOptional(),
      str_minimum: z
        .number()
        .meta({ description: 'Minimum STR required to use this armor.' })
        .exactOptional(),
      weight: z.number().meta({ description: 'How much the equipment weighs.' }).exactOptional(),
    }),
  )
  .meta({ description: '`Armor`\n' })

export type Armor = z.infer<typeof ArmorSchema>

export const DamageSchema = z
  .object({
    damage_dice: z.string().exactOptional(),
    damage_type: APIReferenceSchema.exactOptional(),
  })
  .meta({ description: '`Damage`\n' })

export type Damage = z.infer<typeof DamageSchema>

export const DCSchema = z
  .object({
    dc_type: APIReferenceSchema.exactOptional(),
    dc_value: z.number().meta({ description: 'Value to beat' }).exactOptional(),
    success_type: z
      .string()
      .meta({
        description: 'Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"',
      })
      .exactOptional(),
  })
  .meta({ description: '`DC`\n' })

export type DC = z.infer<typeof DCSchema>

type ChoiceType = {
  choose?: number
  desc?: string
  from?: z.infer<typeof OptionSetSchema>
  type?: string
}

export const ChoiceSchema: z.ZodType<ChoiceType> = z
  .object({
    choose: z
      .number()
      .meta({ description: 'Number of items to pick from the list.' })
      .exactOptional(),
    desc: z.string().meta({ description: 'Description of the choice to be made.' }).exactOptional(),
    from: z.lazy(() => OptionSetSchema).exactOptional(),
    type: z.string().meta({ description: 'Type of the resources to choose from.' }).exactOptional(),
  })
  .meta({ description: '`Choice`\n' })

export type Choice = z.infer<typeof ChoiceSchema>

type OptionSetType =
  | { option_set_type?: string; options_array?: z.infer<typeof OptionSchema>[] }
  | { equipment_category?: z.infer<typeof APIReferenceSchema>; option_set_type?: string }
  | { option_set_type?: string; resource_list?: string }

export const OptionSetSchema: z.ZodType<OptionSetType> = z
  .xor([
    z.object({
      option_set_type: z
        .string()
        .meta({ description: 'Type of option set; determines other attributes.' })
        .exactOptional(),
      options_array: z
        .array(z.lazy(() => OptionSchema))
        .meta({ description: 'Array of options to choose from.' })
        .exactOptional(),
    }),
    z.object({
      equipment_category: APIReferenceSchema.exactOptional(),
      option_set_type: z
        .string()
        .meta({ description: 'Type of option set; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      option_set_type: z
        .string()
        .meta({ description: 'Type of option set; determines other attributes.' })
        .exactOptional(),
      resource_list: z
        .string()
        .meta({ description: 'A reference (by URL) to a collection in the database.' })
        .exactOptional(),
    }),
  ])
  .meta({ description: '`Option Set`\n' })

export type OptionSet = z.infer<typeof OptionSetSchema>

type OptionType =
  | { item?: z.infer<typeof APIReferenceSchema>; option_type?: string }
  | {
      action_name?: string
      count?: number
      option_type?: string
      type?: 'melee' | 'ranged' | 'ability' | 'magic'
    }
  | { items?: OptionType[]; option_type?: string }
  | { choice?: z.infer<typeof ChoiceSchema>; option_type?: string }
  | { option_type?: string; string?: string }
  | { alignments?: z.infer<typeof APIReferenceSchema>[]; desc?: string; option_type?: string }
  | { count?: number; of?: z.infer<typeof APIReferenceSchema>; option_type?: string }
  | {
      ability_score?: z.infer<typeof APIReferenceSchema>
      minimum_score?: number
      option_type?: string
    }
  | { ability_score?: z.infer<typeof APIReferenceSchema>; bonus?: number; option_type?: string }
  | {
      damage?: z.infer<typeof DamageSchema>[]
      dc?: z.infer<typeof DCSchema>
      name?: string
      option_type?: string
    }
  | {
      damage_dice?: string
      damage_type?: z.infer<typeof APIReferenceSchema>
      notes?: string
      option_type?: string
    }

export const OptionSchema: z.ZodType<OptionType> = z
  .xor([
    z.object({
      item: APIReferenceSchema.exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      action_name: z.string().meta({ description: 'The name of the action.' }).exactOptional(),
      count: z
        .number()
        .meta({ description: 'The number of times this action can be repeated if chosen.' })
        .exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
      type: z
        .enum(['melee', 'ranged', 'ability', 'magic'])
        .meta({
          description: 'For attack options that can be melee, ranged, abilities, or thrown.',
        })
        .exactOptional(),
    }),
    z.object({
      items: z.array(z.lazy(() => OptionSchema)).exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      choice: z.lazy(() => ChoiceSchema).exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
      string: z.string().meta({ description: 'The string.' }).exactOptional(),
    }),
    z.object({
      alignments: z
        .array(APIReferenceSchema)
        .meta({ description: 'A list of alignments of those who might follow the ideal.' })
        .exactOptional(),
      desc: z.string().meta({ description: 'A description of the ideal.' }).exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      count: z.number().meta({ description: 'Count' }).exactOptional(),
      of: APIReferenceSchema.exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      ability_score: APIReferenceSchema.exactOptional(),
      minimum_score: z
        .number()
        .meta({ description: 'The minimum score required to satisfy the prerequisite.' })
        .exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      ability_score: APIReferenceSchema.exactOptional(),
      bonus: z
        .number()
        .meta({ description: 'The bonus being applied to the ability score' })
        .exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      damage: z
        .array(DamageSchema)
        .meta({ description: 'Damage dealt by the breath attack, if any.' })
        .exactOptional(),
      dc: DCSchema.exactOptional(),
      name: z.string().meta({ description: 'Name of the breath' }).exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
    z.object({
      damage_dice: z
        .string()
        .meta({ description: 'Damage expressed in dice (e.g. "13d6").' })
        .exactOptional(),
      damage_type: APIReferenceSchema.exactOptional(),
      notes: z.string().meta({ description: 'Information regarding the damage.' }).exactOptional(),
      option_type: z
        .string()
        .meta({ description: 'Type of option; determines other attributes.' })
        .exactOptional(),
    }),
  ])
  .meta({ description: '`Option`\n' })

export type Option = z.infer<typeof OptionSchema>

export const BackgroundSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      bonds: ChoiceSchema.exactOptional(),
      feature: z
        .object({ desc: z.array(z.string()).exactOptional(), name: z.string().exactOptional() })
        .meta({ description: 'Special feature granted to new characters of this background.' })
        .exactOptional(),
      flaws: ChoiceSchema.exactOptional(),
      ideals: ChoiceSchema.exactOptional(),
      language_options: ChoiceSchema.exactOptional(),
      personality_traits: z
        .object({})
        .meta({ description: 'Choice of personality traits for this background.' })
        .exactOptional(),
      starting_equipment: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting equipment for all new characters of this background.' })
        .exactOptional(),
      starting_equipment_options: ChoiceSchema.exactOptional(),
      starting_proficiencies: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting proficiencies for all new characters of this background.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Background`\n' })

export type Background = z.infer<typeof BackgroundSchema>

export const PrerequisiteSchema = z
  .object({
    ability_score: APIReferenceSchema.exactOptional(),
    minimum_score: z
      .number()
      .meta({ description: 'Minimum score to meet the prerequisite.' })
      .exactOptional(),
  })
  .meta({ description: '`Prerequisite`\n' })

export type Prerequisite = z.infer<typeof PrerequisiteSchema>

export const MulticlassingSchema = z
  .object({
    prerequisite_options: z
      .array(ChoiceSchema)
      .meta({ description: 'List of choices of prerequisites to meet for.' })
      .exactOptional(),
    prerequisites: z
      .array(PrerequisiteSchema)
      .meta({ description: 'List of prerequisites that must be met.' })
      .exactOptional(),
    proficiencies: z
      .array(APIReferenceSchema)
      .meta({ description: 'List of proficiencies available when multiclassing.' })
      .exactOptional(),
    proficiency_choices: z
      .array(ChoiceSchema)
      .meta({ description: 'List of choices of proficiencies that are given when multiclassing.' })
      .exactOptional(),
  })
  .meta({ description: '`Multiclassing`\n' })

export type Multiclassing = z.infer<typeof MulticlassingSchema>

export const SpellcastingSchema = z
  .object({
    info: z
      .array(
        z.object({
          desc: z.array(z.string()).meta({ description: 'Feature description.' }).exactOptional(),
          name: z.string().meta({ description: 'Feature name.' }).exactOptional(),
        }),
      )
      .meta({ description: "Descriptions of the class' ability to cast spells." })
      .exactOptional(),
    level: z
      .number()
      .meta({ description: 'Level at which the class can start using its spellcasting abilities.' })
      .exactOptional(),
    spellcasting_ability: APIReferenceSchema.meta({
      description: 'Reference to the `AbilityScore` used for spellcasting by the class.',
    }).exactOptional(),
  })
  .meta({ description: '`Spellcasting`\n' })

export type Spellcasting = z.infer<typeof SpellcastingSchema>

export const ClassSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      class_levels: z
        .string()
        .meta({ description: 'URL of the level resource for the class.' })
        .exactOptional(),
      hit_die: z
        .number()
        .meta({ description: 'Hit die of the class. (ex: 12 == 1d12).' })
        .exactOptional(),
      multi_classing: MulticlassingSchema.exactOptional(),
      proficiencies: z
        .array(APIReferenceSchema)
        .meta({
          description: 'List of starting proficiencies for all new characters of this class.',
        })
        .exactOptional(),
      proficiency_choices: z
        .array(ChoiceSchema)
        .meta({ description: 'List of choices of starting proficiencies.' })
        .exactOptional(),
      saving_throws: z
        .array(APIReferenceSchema)
        .meta({ description: 'Saving throws the class is proficient in.' })
        .exactOptional(),
      spellcasting: SpellcastingSchema.exactOptional(),
      spells: z
        .string()
        .meta({ description: 'URL of the spell resource list for the class.' })
        .exactOptional(),
      starting_equipment: z
        .array(
          z.object({
            equipment: APIReferenceSchema.exactOptional(),
            quantity: z.number().exactOptional(),
          }),
        )
        .meta({
          description:
            'List of equipment and their quantities all players of the class start with.',
        })
        .exactOptional(),
      starting_equipment_options: z
        .array(ChoiceSchema)
        .meta({ description: 'List of choices of starting equipment.' })
        .exactOptional(),
      subclasses: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of all possible subclasses this class can specialize in.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Class`\n' })

export type Class = z.infer<typeof ClassSchema>

export const ClassLevelSchema = z
  .object({
    ability_score_bonuses: z
      .number()
      .meta({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      })
      .exactOptional(),
    class_specific: z
      .union([
        z
          .object({
            brutal_critical_dice: z.number().exactOptional(),
            rage_count: z.number().exactOptional(),
            rage_damage_bonus: z.number().exactOptional(),
          })
          .meta({ description: 'Barbarian Class Specific Features' }),
        z
          .object({
            bardic_inspiration_dice: z.number().exactOptional(),
            magical_secrets_max_5: z.number().exactOptional(),
            magical_secrets_max_7: z.number().exactOptional(),
            magical_secrets_max_9: z.number().exactOptional(),
            song_of_rest_die: z.number().exactOptional(),
          })
          .meta({ description: 'Bard Class Specific Features' }),
        z
          .object({
            channel_divinity_charges: z.number().exactOptional(),
            destroy_undead_cr: z.number().exactOptional(),
          })
          .meta({ description: 'Cleric Class Specific Features' }),
        z
          .object({
            wild_shape_fly: z.boolean().exactOptional(),
            wild_shape_max_cr: z.number().exactOptional(),
            wild_shape_swim: z.boolean().exactOptional(),
          })
          .meta({ description: 'Druid Class Specific Features' }),
        z
          .object({
            action_surges: z.number().exactOptional(),
            extra_attacks: z.number().exactOptional(),
            indomitable_uses: z.number().exactOptional(),
          })
          .meta({ description: 'Fighter Class Specific Features' }),
        z
          .object({
            ki_points: z.number().exactOptional(),
            martial_arts: z
              .object({
                dice_count: z.number().exactOptional(),
                dice_value: z.number().exactOptional(),
              })
              .exactOptional(),
            unarmored_movement: z.number().exactOptional(),
          })
          .meta({ description: 'Monk Class Specific Features' }),
        z
          .object({ aura_range: z.number().exactOptional() })
          .meta({ description: 'Paladin Class Specific Features' }),
        z
          .object({
            favored_enemies: z.number().exactOptional(),
            favored_terrain: z.number().exactOptional(),
          })
          .meta({ description: 'Bard Ranger Specific Features' }),
        z
          .object({
            sneak_attack: z
              .object({
                dice_count: z.number().exactOptional(),
                dice_value: z.number().exactOptional(),
              })
              .exactOptional(),
          })
          .meta({ description: 'Bard Rogue Specific Features' }),
        z
          .object({
            creating_spell_slots: z
              .array(
                z.object({
                  sorcery_point_cost: z.number().exactOptional(),
                  spell_slot_level: z.number().exactOptional(),
                }),
              )
              .exactOptional(),
            metamagic_known: z.number().exactOptional(),
            sorcery_points: z.number().exactOptional(),
          })
          .meta({ description: 'Bard Sorcerer Specific Features' }),
        z
          .object({
            invocations_known: z.number().exactOptional(),
            mystic_arcanum_level_6: z.number().exactOptional(),
            mystic_arcanum_level_7: z.number().exactOptional(),
            mystic_arcanum_level_8: z.number().exactOptional(),
            mystic_arcanum_level_9: z.number().exactOptional(),
          })
          .meta({ description: 'Bard Warlock Specific Features' }),
        z
          .object({ arcane_recover_levels: z.number().exactOptional() })
          .meta({ description: 'Wizard Class Specific Features' }),
      ])
      .meta({
        description:
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
      })
      .exactOptional(),
    features: z
      .array(APIReferenceSchema)
      .meta({ description: 'Features automatically gained at this level.' })
      .exactOptional(),
    index: z
      .string()
      .meta({ description: 'Resource index for shorthand searching.' })
      .exactOptional(),
    level: z
      .number()
      .meta({ description: 'The number value for the current level object.' })
      .exactOptional(),
    prof_bonus: z
      .number()
      .meta({ description: 'Proficiency bonus for this class at the specified level.' })
      .exactOptional(),
    spellcasting: z
      .object({
        cantrips_known: z.number().exactOptional(),
        spell_slots_level_1: z.number().exactOptional(),
        spell_slots_level_2: z.number().exactOptional(),
        spell_slots_level_3: z.number().exactOptional(),
        spell_slots_level_4: z.number().exactOptional(),
        spell_slots_level_5: z.number().exactOptional(),
        spell_slots_level_6: z.number().exactOptional(),
        spell_slots_level_7: z.number().exactOptional(),
        spell_slots_level_8: z.number().exactOptional(),
        spell_slots_level_9: z.number().exactOptional(),
        spells_known: z.number().exactOptional(),
      })
      .meta({ description: 'Summary of spells known at this level.' })
      .exactOptional(),
    url: z.string().meta({ description: 'URL of the referenced resource.' }).exactOptional(),
  })
  .meta({ description: '`ClassLevel`\n' })

export type ClassLevel = z.infer<typeof ClassLevelSchema>

export const ConditionSchema = z
  .intersection(APIReferenceSchema, ResourceDescriptionSchema)
  .meta({ description: '`Condition`\n' })

export type Condition = z.infer<typeof ConditionSchema>

export const DamageAtCharacterLevelSchema = z
  .object({
    damage_at_character_level: z.any().exactOptional(),
    damage_type: APIReferenceSchema.exactOptional(),
  })
  .meta({ description: "'Spell Damage'\n" })

export type DamageAtCharacterLevel = z.infer<typeof DamageAtCharacterLevelSchema>

export const DamageAtSlotLevelSchema = z
  .object({
    damage_at_slot_level: z.any().exactOptional(),
    damage_type: APIReferenceSchema.exactOptional(),
  })
  .meta({ description: "'Spell Damage'\n" })

export type DamageAtSlotLevel = z.infer<typeof DamageAtSlotLevelSchema>

export const DamageTypeSchema = z
  .intersection(APIReferenceSchema, ResourceDescriptionSchema)
  .meta({ description: '`DamageType`\n' })

export type DamageType = z.infer<typeof DamageTypeSchema>

export const WeaponSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      category_range: z
        .string()
        .meta({ description: 'A combination of weapon_category and weapon_range.' })
        .exactOptional(),
      cost: CostSchema.exactOptional(),
      damage: DamageSchema.exactOptional(),
      equipment_category: APIReferenceSchema.exactOptional(),
      properties: z
        .array(APIReferenceSchema)
        .meta({ description: 'A list of the properties this weapon has.' })
        .exactOptional(),
      range: z
        .object({
          long: z
            .number()
            .meta({ description: "The weapon's long range in feet." })
            .exactOptional(),
          normal: z
            .number()
            .meta({ description: "The weapon's normal range in feet." })
            .exactOptional(),
        })
        .exactOptional(),
      two_handed_damage: DamageSchema.exactOptional(),
      weapon_category: z
        .string()
        .meta({ description: 'The category of weapon this falls into.' })
        .exactOptional(),
      weapon_range: z
        .string()
        .meta({ description: 'Whether this is a Melee or Ranged weapon.' })
        .exactOptional(),
      weight: z.number().meta({ description: 'How much the equipment weighs.' }).exactOptional(),
    }),
  )
  .meta({ description: '`Weapon`\n' })

export type Weapon = z.infer<typeof WeaponSchema>

export const GearSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      cost: CostSchema.exactOptional(),
      equipment_category: APIReferenceSchema.exactOptional(),
      gear_category: APIReferenceSchema.exactOptional(),
      weight: z.number().meta({ description: 'How much the equipment weighs.' }).exactOptional(),
    }),
  )
  .meta({ description: '`Gear`\n' })

export type Gear = z.infer<typeof GearSchema>

export const EquipmentPackSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      contents: z
        .array(APIReferenceSchema)
        .meta({ description: 'The list of adventuring gear in the pack.' })
        .exactOptional(),
      cost: CostSchema.exactOptional(),
      equipment_category: APIReferenceSchema.exactOptional(),
      gear_category: APIReferenceSchema.exactOptional(),
    }),
  )
  .meta({ description: '`EquipmentPack`\n' })

export type EquipmentPack = z.infer<typeof EquipmentPackSchema>

export const EquipmentSchema = z
  .union([WeaponSchema, ArmorSchema, GearSchema, EquipmentPackSchema])
  .meta({ description: '`Equipment`\n' })

export type Equipment = z.infer<typeof EquipmentSchema>

export const EquipmentCategorySchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      equipment: z
        .array(APIReferenceSchema)
        .meta({ description: 'A list of the equipment that falls into this category.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`EquipmentCategory`\n' })

export type EquipmentCategory = z.infer<typeof EquipmentCategorySchema>

export const FeatSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      prerequisites: z
        .array(PrerequisiteSchema)
        .meta({ description: 'An object of APIReferences to ability scores and minimum scores.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Feat`\n' })

export type Feat = z.infer<typeof FeatSchema>

export const FeatureSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      class: APIReferenceSchema.exactOptional(),
      feature_specific: z
        .any()
        .meta({ description: 'Information specific to this feature.' })
        .exactOptional(),
      level: z.number().meta({ description: 'The level this feature is gained.' }).exactOptional(),
      parent: APIReferenceSchema.exactOptional(),
      prerequisites: z
        .array(
          z.union([
            z.object({ level: z.number().exactOptional(), type: z.string().exactOptional() }),
            z.object({ feature: z.string().exactOptional(), type: z.string().exactOptional() }),
            z.object({ spell: z.string().exactOptional(), type: z.string().exactOptional() }),
          ]),
        )
        .meta({
          description: 'The prerequisites for this feature.',
          examples: [
            [
              { level: 3, type: 'level' },
              { feature: 'martial-archetype', type: 'feature' },
              { spell: 'shield', type: 'spell' },
            ],
          ],
        })
        .exactOptional(),
      subclass: APIReferenceSchema.exactOptional(),
    }),
  )
  .meta({ description: '`Feature`\n' })

export type Feature = z.infer<typeof FeatureSchema>

export const LanguageSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      desc: z.string().meta({ description: 'Brief description of the language.' }).exactOptional(),
      script: z
        .string()
        .meta({ description: 'Script used for writing in the language.' })
        .exactOptional(),
      type: z.enum(['Standard', 'Exotic']).exactOptional(),
      typical_speakers: z
        .array(z.string())
        .meta({ description: 'List of races that tend to speak the language.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Language`\n' })

export type Language = z.infer<typeof LanguageSchema>

export const MagicItemSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      equipment_category: APIReferenceSchema.exactOptional(),
      rarity: z
        .object({
          name: z
            .enum(['Varies', 'Common', 'Uncommon', 'Rare', 'Very Rare', 'Legendary', 'Artifact'])
            .meta({ description: 'The rarity of the item.' })
            .exactOptional(),
        })
        .exactOptional(),
      variant: z
        .boolean()
        .meta({ description: 'Whether this is a variant or not' })
        .exactOptional(),
      variants: z.array(APIReferenceSchema).exactOptional(),
    }),
  )
  .meta({ description: '`MagicItem`\n' })

export type MagicItem = z.infer<typeof MagicItemSchema>

export const MagicSchoolSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      desc: z.string().meta({ description: 'Brief description of the resource.' }).exactOptional(),
    }),
  )
  .meta({ description: '`MagicSchool`\n' })

export type MagicSchool = z.infer<typeof MagicSchoolSchema>

export const MonsterSchema = z
  .intersection(
    z.intersection(
      z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
      z.object({
        charisma: z
          .number()
          .meta({ description: "A monster's ability to charm or intimidate a player." })
          .exactOptional(),
        constitution: z.number().meta({ description: 'How sturdy a monster is."' }).exactOptional(),
        dexterity: z
          .number()
          .meta({ description: "The monster's ability for swift movement or stealth" })
          .exactOptional(),
        intelligence: z
          .number()
          .meta({ description: "The monster's ability to outsmart a player." })
          .exactOptional(),
        strength: z
          .number()
          .meta({ description: 'How hard a monster can hit a player.' })
          .exactOptional(),
        wisdom: z
          .number()
          .meta({ description: "A monster's ability to ascertain the player's plan." })
          .exactOptional(),
      }),
    ),
    z.object({
      actions: z
        .array(
          z
            .object({
              action_options: ChoiceSchema.exactOptional(),
              actions: z
                .array(
                  z.object({
                    action_name: z.string().exactOptional(),
                    count: z.number().exactOptional(),
                    type: z.enum(['melee', 'ranged', 'ability', 'magic']).exactOptional(),
                  }),
                )
                .exactOptional(),
              attack_bonus: z.number().exactOptional(),
              attacks: z
                .array(
                  z.object({
                    damage: z
                      .lazy(
                        () =>
                          Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                      )
                      .exactOptional(),
                    dc: DCSchema.exactOptional(),
                    name: z.string().exactOptional(),
                  }),
                )
                .exactOptional(),
              damage: z
                .array(
                  z
                    .object({
                      damage_dice: z
                        .string()
                        .regex(/^\d+d\d+(\+\d+)?$/)
                        .meta({ examples: ['2d6+5'] })
                        .exactOptional(),
                      damage_type: APIReferenceSchema.exactOptional(),
                    })
                    .meta({
                      description: 'Damage type and dice associated with a particular attack.',
                    }),
                )
                .exactOptional(),
              dc: DCSchema.exactOptional(),
              desc: z.string().exactOptional(),
              multiattack_type: z.string().exactOptional(),
              name: z.string().exactOptional(),
              options: ChoiceSchema.exactOptional(),
            })
            .meta({
              description:
                'Action available to a `Monster` in addition to the standard creature actions.',
            }),
        )
        .meta({
          description: 'A list of actions that are available to the monster to take during combat.',
        })
        .exactOptional(),
      alignments: z
        .enum([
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
        ])
        .meta({ description: "A creature's general moral and personal attitudes." })
        .exactOptional(),
      armor_class: z
        .array(
          z
            .xor([
              z.object({
                desc: z.string().exactOptional(),
                type: z.literal('dex').exactOptional(),
                value: z.number().exactOptional(),
              }),
              z.object({
                desc: z.string().exactOptional(),
                type: z.literal('natural').exactOptional(),
                value: z.number().exactOptional(),
              }),
              z.object({
                armor: z.array(APIReferenceSchema).exactOptional(),
                desc: z.string().exactOptional(),
                type: z.literal('armor').exactOptional(),
                value: z.number().exactOptional(),
              }),
              z.object({
                desc: z.string().exactOptional(),
                spell: APIReferenceSchema.exactOptional(),
                type: z.literal('spell').exactOptional(),
                value: z.number().exactOptional(),
              }),
              z.object({
                condition: APIReferenceSchema.exactOptional(),
                desc: z.string().exactOptional(),
                type: z.literal('condition').exactOptional(),
                value: z.number().exactOptional(),
              }),
            ])
            .meta({ description: 'The armor class of a monster.' }),
        )
        .meta({
          description: 'The difficulty for a player to successfully deal damage to a monster.',
        })
        .exactOptional(),
      challenge_rating: z
        .number()
        .min(0)
        .max(21)
        .meta({
          description:
            "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
        })
        .exactOptional(),
      condition_immunities: z
        .array(APIReferenceSchema)
        .meta({ description: 'A list of conditions that a monster is immune to.' })
        .exactOptional(),
      damage_immunities: z
        .array(z.string())
        .meta({
          description: 'A list of damage types that a monster will take double damage from.',
        })
        .exactOptional(),
      damage_resistances: z
        .array(z.string())
        .meta({ description: 'A list of damage types that a monster will take half damage from.' })
        .exactOptional(),
      damage_vulnerabilities: z
        .array(z.string())
        .meta({
          description: 'A list of damage types that a monster will take double damage from.',
        })
        .exactOptional(),
      forms: z
        .array(APIReferenceSchema)
        .meta({
          description:
            'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
        })
        .exactOptional(),
      hit_dice: z
        .string()
        .meta({
          description:
            'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
        })
        .exactOptional(),
      hit_points: z
        .number()
        .meta({
          description:
            'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
        })
        .exactOptional(),
      hit_points_roll: z
        .string()
        .meta({
          description:
            "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
        })
        .exactOptional(),
      image: z.string().meta({ description: 'The image url of the monster.' }).exactOptional(),
      languages: z
        .string()
        .meta({ description: 'The languages a monster is able to speak.' })
        .exactOptional(),
      legendary_actions: z
        .array(z.unknown())
        .meta({
          description:
            'A list of legendary actions that are available to the monster to take during combat.',
        })
        .exactOptional(),
      proficiencies: z
        .array(
          z.object({
            proficiency: APIReferenceSchema.exactOptional(),
            value: z.number().exactOptional(),
          }),
        )
        .meta({ description: 'A list of proficiencies of a monster.' })
        .exactOptional(),
      reactions: z
        .array(z.unknown())
        .meta({
          description:
            'A list of reactions that is available to the monster to take during combat.',
        })
        .exactOptional(),
      senses: z
        .object({
          blindsight: z
            .string()
            .meta({
              description:
                'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
            })
            .exactOptional(),
          darkvision: z
            .string()
            .meta({
              description:
                'A monster with darkvision can see in the dark within a specific radius.',
            })
            .exactOptional(),
          passive_perception: z
            .number()
            .meta({ description: "The monster's passive perception (wisdom) score." })
            .exactOptional(),
          tremorsense: z
            .string()
            .meta({
              description:
                'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
            })
            .exactOptional(),
          truesight: z
            .string()
            .meta({
              description:
                'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
            })
            .exactOptional(),
        })
        .meta({
          description:
            'Monsters typically have a passive perception but they might also have other senses to detect players.',
        })
        .exactOptional(),
      size: z
        .enum(['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan'])
        .meta({ description: 'The size of the monster ranging from Tiny to Gargantuan."' })
        .exactOptional(),
      special_abilities: z
        .array(
          z.object({
            attack_bonus: z.number().exactOptional(),
            damage: z
              .array(
                z.lazy(
                  () =>
                    Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                ),
              )
              .exactOptional(),
            dc: DCSchema.exactOptional(),
            desc: z.string().exactOptional(),
            name: z.string().exactOptional(),
            spellcasting: z
              .object({
                ability: APIReferenceSchema.exactOptional(),
                components_required: z.array(z.string()).exactOptional(),
                dc: z.number().exactOptional(),
                modifier: z.number().exactOptional(),
                school: z.string().exactOptional(),
                slots: z.record(z.string(), z.number()).exactOptional(),
                spells: z
                  .array(
                    z.object({
                      level: z.number().exactOptional(),
                      name: z.string().exactOptional(),
                      url: z.string().exactOptional(),
                      usage: z
                        .lazy(
                          () =>
                            Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesSpecialAbilitiesItemsPropertiesUsage,
                        )
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
              })
              .exactOptional(),
            usage: z
              .object({
                rest_types: z.array(z.string()).exactOptional(),
                times: z.number().exactOptional(),
                type: z
                  .enum(['at will', 'per day', 'recharge after rest', 'recharge on roll'])
                  .exactOptional(),
              })
              .exactOptional(),
          }),
        )
        .meta({ description: "A list of the monster's special abilities." })
        .exactOptional(),
      speed: z
        .object({
          burrow: z
            .string()
            .meta({
              description:
                'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
            })
            .exactOptional(),
          climb: z
            .string()
            .meta({
              description:
                'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
            })
            .exactOptional(),
          fly: z
            .string()
            .meta({
              description:
                'A monster that has a flying speed can use all or part of its movement to fly.',
            })
            .exactOptional(),
          swim: z
            .string()
            .meta({
              description:
                'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
            })
            .exactOptional(),
          walk: z
            .string()
            .meta({
              description:
                'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
            })
            .exactOptional(),
        })
        .meta({ description: 'Speed for a monster determines how fast it can move per turn.' })
        .exactOptional(),
      subtype: z
        .string()
        .meta({
          description: 'The sub-category of a monster used for classification of monsters."',
        })
        .exactOptional(),
      type: z.string().meta({ description: 'The type of monster.' }).exactOptional(),
      xp: z
        .number()
        .meta({
          description:
            'The number of experience points (XP) a monster is worth is based on its challenge rating.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Monster`\n' })

export type Monster = z.infer<typeof MonsterSchema>

export const ProficiencySchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      classes: z
        .array(APIReferenceSchema)
        .meta({ description: 'Classes that start with this proficiency.' })
        .exactOptional(),
      races: z
        .array(APIReferenceSchema)
        .meta({ description: 'Races that start with this proficiency.' })
        .exactOptional(),
      reference: APIReferenceSchema.meta({
        description: '`APIReference` to the full description of the related resource.\n',
      }).exactOptional(),
      type: z
        .string()
        .meta({ description: 'The general category of the proficiency.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Proficiency`\n' })

export type Proficiency = z.infer<typeof ProficiencySchema>

export const RaceSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      ability_bonuses: z
        .array(AbilityBonusSchema)
        .meta({ description: 'Racial bonuses to ability scores.' })
        .exactOptional(),
      age: z
        .string()
        .meta({ description: 'Flavor description of possible ages for this race.' })
        .exactOptional(),
      alignment: z
        .string()
        .meta({ description: 'Flavor description of likely alignments this race takes.' })
        .exactOptional(),
      language_desc: z
        .string()
        .meta({ description: 'Flavor description of the languages this race knows.' })
        .exactOptional(),
      languages: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting languages for all new characters of this race.' })
        .exactOptional(),
      size: z.string().meta({ description: 'Size class of this race.' }).exactOptional(),
      size_description: z
        .string()
        .meta({ description: 'Flavor description of height and weight for this race.' })
        .exactOptional(),
      speed: z
        .number()
        .meta({ description: 'Base move speed for this race (in feet per round).' })
        .exactOptional(),
      starting_proficiencies: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting proficiencies for all new characters of this race.' })
        .exactOptional(),
      starting_proficiency_options: ChoiceSchema.meta({
        description: 'Starting proficiency options for all new characters of this race.',
      }).exactOptional(),
      subraces: z
        .array(APIReferenceSchema)
        .meta({ description: 'All possible subraces that this race includes.' })
        .exactOptional(),
      traits: z
        .array(APIReferenceSchema)
        .meta({ description: 'Racial traits that provide benefits to its members.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Race`\n' })

export type Race = z.infer<typeof RaceSchema>

export const RuleSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      desc: z.string().meta({ description: 'Description of the rule.' }).exactOptional(),
      subsections: z
        .array(APIReferenceSchema)
        .meta({
          description: 'List of sections for each subheading underneath the rule in the SRD.',
        })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Rule`\n' })

export type Rule = z.infer<typeof RuleSchema>

export const RuleSectionSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      desc: z.string().meta({ description: 'Description of the rule.' }).exactOptional(),
    }),
  )
  .meta({ description: '`RuleSection`\n' })

export type RuleSection = z.infer<typeof RuleSectionSchema>

export const SkillSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({ ability_score: APIReferenceSchema.exactOptional() }),
  )
  .meta({ description: '`Skill`\n' })

export type Skill = z.infer<typeof SkillSchema>

export const SpellSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      area_of_effect: AreaOfEffectSchema.exactOptional(),
      attack_type: z.string().meta({ description: 'Attack type of the spell.' }).exactOptional(),
      casting_time: z
        .string()
        .meta({ description: 'How long it takes for the spell to activate.' })
        .exactOptional(),
      classes: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of classes that are able to learn the spell.' })
        .exactOptional(),
      components: z
        .array(z.enum(['V', 'S', 'M']))
        .meta({
          description:
            'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
        })
        .exactOptional(),
      concentration: z
        .boolean()
        .meta({ description: 'Determines if a spell needs concentration to persist.' })
        .exactOptional(),
      damage: z.xor([DamageAtCharacterLevelSchema, DamageAtSlotLevelSchema]).exactOptional(),
      duration: z
        .string()
        .meta({ description: 'How long the spell effect lasts.' })
        .exactOptional(),
      higher_level: z
        .array(z.string())
        .meta({ description: 'List of descriptions for casting the spell at higher levels.' })
        .exactOptional(),
      level: z.number().meta({ description: 'Level of the spell.' }).exactOptional(),
      material: z
        .string()
        .meta({ description: 'Material component for the spell to be cast.' })
        .exactOptional(),
      range: z
        .string()
        .meta({ description: 'Range of the spell, usually expressed in feet.' })
        .exactOptional(),
      ritual: z
        .boolean()
        .meta({ description: 'Determines if a spell can be cast in a 10-min(in-game) ritual.' })
        .exactOptional(),
      school: APIReferenceSchema.meta({
        description: 'Magic school this spell belongs to.',
      }).exactOptional(),
      subclasses: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of subclasses that have access to the spell.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Spell`\n' })

export type Spell = z.infer<typeof SpellSchema>

export const SpellPrerequisiteSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      type: z.string().meta({ description: 'The type of prerequisite.' }).exactOptional(),
    }),
  )
  .meta({ description: '`SpellPrerequisite`\n' })

export type SpellPrerequisite = z.infer<typeof SpellPrerequisiteSchema>

export const SubclassSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      class: APIReferenceSchema.exactOptional(),
      spells: z
        .array(
          z.object({
            prerequisites: z.array(SpellPrerequisiteSchema).exactOptional(),
            spell: APIReferenceSchema.exactOptional(),
          }),
        )
        .exactOptional(),
      subclass_flavor: z
        .string()
        .meta({ description: 'Lore-friendly flavor text for a classes respective subclass.' })
        .exactOptional(),
      subclass_levels: z
        .string()
        .meta({ description: 'Resource url that shows the subclass level progression.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Subclass`\n' })

export type Subclass = z.infer<typeof SubclassSchema>

export const SubclassLevelSchema = z
  .object({
    ability_score_bonuses: z
      .number()
      .meta({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      })
      .exactOptional(),
    classspecific: z
      .record(z.string(), z.any())
      .meta({
        description:
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
      })
      .exactOptional(),
    features: z
      .array(APIReferenceSchema)
      .meta({ description: 'List of features gained at this level.' })
      .exactOptional(),
    index: z
      .string()
      .meta({ description: 'Resource index for shorthand searching.' })
      .exactOptional(),
    level: z
      .number()
      .meta({ description: 'Number value for the current level object.' })
      .exactOptional(),
    prof_bonus: z
      .number()
      .meta({ description: 'Proficiency bonus for this class at the specified level.' })
      .exactOptional(),
    spellcasting: z
      .object({
        cantrips_known: z.number().exactOptional(),
        spell_slots_level_1: z.number().exactOptional(),
        spell_slots_level_2: z.number().exactOptional(),
        spell_slots_level_3: z.number().exactOptional(),
        spell_slots_level_4: z.number().exactOptional(),
        spell_slots_level_5: z.number().exactOptional(),
        spell_slots_level_6: z.number().exactOptional(),
        spell_slots_level_7: z.number().exactOptional(),
        spell_slots_level_8: z.number().exactOptional(),
        spell_slots_level_9: z.number().exactOptional(),
        spells_known: z.number().exactOptional(),
      })
      .meta({ description: 'Summary of spells known at this level.' })
      .exactOptional(),
    url: z.string().meta({ description: 'URL of the referenced resource.' }).exactOptional(),
  })
  .meta({ description: '`SubclassLevel`\n' })

export type SubclassLevel = z.infer<typeof SubclassLevelSchema>

export const SubclassLevelResourceSchema = z.object({
  class: APIReferenceSchema.exactOptional(),
  features: z.array(APIReferenceSchema).exactOptional(),
  index: z.string().exactOptional(),
  level: z.number().exactOptional(),
  subclass: APIReferenceSchema.exactOptional(),
  url: z.string().exactOptional(),
})

export type SubclassLevelResource = z.infer<typeof SubclassLevelResourceSchema>

export const SubraceSchema = z
  .intersection(
    APIReferenceSchema,
    z.object({
      ability_bonuses: z
        .array(AbilityBonusSchema)
        .meta({ description: 'Additional ability bonuses for the subrace.' })
        .exactOptional(),
      desc: z.string().meta({ description: 'Description of the subrace.' }).exactOptional(),
      language_options: ChoiceSchema.meta({
        description: 'Starting languages to choose from for the subrace.',
      }).exactOptional(),
      languages: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting languages for all new characters of the subrace.' })
        .exactOptional(),
      race: APIReferenceSchema.meta({
        description: 'Parent race for the subrace.',
      }).exactOptional(),
      racial_traits: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of traits that for the subrace.' })
        .exactOptional(),
      starting_proficiencies: z
        .array(APIReferenceSchema)
        .meta({ description: 'Starting proficiencies for all new characters of the subrace.' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Subrace`\n' })

export type Subrace = z.infer<typeof SubraceSchema>

export const TraitSchema = z
  .intersection(
    z.intersection(APIReferenceSchema, ResourceDescriptionSchema),
    z.object({
      language_options: ChoiceSchema.exactOptional(),
      proficiencies: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of `Proficiencies` this trait grants.' })
        .exactOptional(),
      proficiency_choices: ChoiceSchema.exactOptional(),
      races: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of `Races` that have access to the trait.' })
        .exactOptional(),
      subraces: z
        .array(APIReferenceSchema)
        .meta({ description: 'List of `Subraces` that have access to the trait.' })
        .exactOptional(),
      trait_specific: z
        .xor([
          ChoiceSchema,
          ChoiceSchema,
          z.object({
            'breath-weapon': z
              .object({
                area_of_effect: AreaOfEffectSchema.exactOptional(),
                damage: z
                  .object({
                    damage_at_character_level: z.record(z.string(), z.string()).exactOptional(),
                    damage_type: APIReferenceSchema.exactOptional(),
                  })
                  .exactOptional(),
                dc: DCSchema.exactOptional(),
                desc: z.string().exactOptional(),
                name: z.string().exactOptional(),
                usage: z
                  .object({ times: z.number().exactOptional(), type: z.string().exactOptional() })
                  .meta({ description: 'Description of the usage constraints of this action.' })
                  .exactOptional(),
              })
              .meta({
                description: 'The breath weapon action associated with a draconic ancestry.',
              })
              .exactOptional(),
            'damage-type': APIReferenceSchema.meta({
              description: 'A damage type associated with this trait.',
            }).exactOptional(),
          }),
        ])
        .meta({ description: 'Information specific to this trait' })
        .exactOptional(),
    }),
  )
  .meta({ description: '`Trait`\n' })

export type Trait = z.infer<typeof TraitSchema>

export const WeaponPropertySchema = z
  .intersection(APIReferenceSchema, ResourceDescriptionSchema)
  .meta({ description: 'WeaponProperty' })

export type WeaponProperty = z.infer<typeof WeaponPropertySchema>

export const ErrorResponseSchema = z.object({ error: z.string() })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const AbilityScoreIndexParamsSchema = z
  .enum(['cha', 'con', 'dex', 'int', 'str', 'wis'])
  .meta({ examples: ['cha'] })
export const AlignmentIndexParamsSchema = z
  .enum([
    'chaotic-neutral',
    'chaotic-evil',
    'chaotic-good',
    'lawful-neutral',
    'lawful-evil',
    'lawful-good',
    'neutral',
    'neutral-evil',
    'neutral-good',
  ])
  .meta({ examples: ['chaotic-neutral'] })
export const BackgroundIndexParamsSchema = z.literal('acolyte').meta({ examples: ['acolyte'] })
export const BaseEndpointIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['ability-scores'] })
export const ChallengeRatingFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  ),
)
export const ClassIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['paladin'] })
export const ClassLevelParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(0).max(20),
  )
  .meta({ examples: [3] })
export const ConditionIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['blinded'] })
export const DamageTypeIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['acid'] })
export const EquipmentIndexParamsSchema = z.string().meta({ examples: ['club'] })
export const FeatureIndexParamsSchema = z.string()
export const LanguageIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['abyssal'] })
export const LevelFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(
    z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  ),
)
export const LevelsSubclassFilterParamsSchema = z.string()
export const MagicSchoolIndexParamsSchema = z
  .enum([
    'abjuration',
    'conjuration',
    'divination',
    'enchantment',
    'evocation',
    'illusion',
    'necromancy',
    'transmutation',
  ])
  .meta({ examples: ['abjuration'] })
export const MonsterIndexParamsSchema = z.string().meta({ examples: ['aboleth'] })
export const ProficiencyIndexParamsSchema = z.string().meta({ examples: ['medium-armor'] })
export const RaceIndexParamsSchema = z
  .enum([
    'dragonborn',
    'dwarf',
    'elf',
    'gnome',
    'half-elf',
    'half-orc',
    'halfling',
    'human',
    'tiefling',
  ])
  .meta({ examples: ['elf'] })
export const RuleIndexParamsSchema = z
  .enum(['adventuring', 'appendix', 'combat', 'equipment', 'spellcasting', 'using-ability-scores'])
  .meta({ examples: ['adventuring'] })
export const RuleSectionIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['traps'] })
export const SchoolFilterParamsSchema = z.preprocess(
  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
  z.array(z.string()),
)
export const SkillIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['nature'] })
export const SpellIndexParamsSchema = z.string().meta({ examples: ['sacred-flame'] })
export const SpellLevelParamsSchema = z
  .preprocess(
    (val) =>
      typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
        ? Number(val)
        : val,
    z.number().min(1).max(9),
  )
  .meta({ examples: [4] })
export const SubclassIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['fiend'] })
export const SubraceIndexParamsSchema = z
  .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
  .meta({ examples: ['hill-dwarf'] })
export const TraitIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['trance'] })
export const WeaponPropertyIndexParamsSchema = z
  .enum([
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
  ])
  .meta({ examples: ['ammunition'] })

export const getApiHandler = defineHandler({ response: z.record(z.string(), z.string()) })

export const getApiAbilityScoresIndexHandler = defineHandler({
  param: z.object({
    index: z.enum(['cha', 'con', 'dex', 'int', 'str', 'wis']).meta({ examples: ['cha'] }),
  }),
  response: AbilityScoreSchema,
})

export const getApiAlignmentsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'chaotic-neutral',
        'chaotic-evil',
        'chaotic-good',
        'lawful-neutral',
        'lawful-evil',
        'lawful-good',
        'neutral',
        'neutral-evil',
        'neutral-good',
      ])
      .meta({ examples: ['chaotic-neutral'] }),
  }),
  response: AlignmentSchema,
})

export const getApiBackgroundsIndexHandler = defineHandler({
  param: z.object({ index: z.literal('acolyte').meta({ examples: ['acolyte'] }) }),
  response: BackgroundSchema,
})

export const getApiClassesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: ClassSchema,
})

export const getApiClassesIndexFeaturesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexLevelsHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  query: z.object({ subclass: z.string().exactOptional() }),
  response: z.array(ClassLevelSchema),
})

export const getApiClassesIndexLevelsClassLevelHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
    class_level: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(20),
      )
      .meta({ examples: [3] }),
  }),
  response: ClassLevelSchema,
})

export const getApiClassesIndexLevelsClassLevelFeaturesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
    class_level: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(20),
      )
      .meta({ examples: [3] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexLevelsSpellLevelSpellsHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
    spell_level: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(1).max(9),
      )
      .meta({ examples: [4] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexMultiClassingHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: MulticlassingSchema,
})

export const getApiClassesIndexProficienciesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexSpellcastingHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: SpellcastingSchema,
})

export const getApiClassesIndexSpellsHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiClassesIndexSubclassesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['paladin'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiConditionsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['blinded'] }),
  }),
  response: ConditionSchema,
})

export const getApiDamageTypesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['acid'] }),
  }),
  response: DamageTypeSchema,
})

export const getApiEquipmentCategoriesIndexHandler = defineHandler({
  param: z.object({ index: z.string() }),
  response: EquipmentCategorySchema,
})

export const getApiEquipmentIndexHandler = defineHandler({
  param: z.object({ index: z.string().meta({ examples: ['club'] }) }),
  response: EquipmentSchema,
})

export const getApiFeatsIndexHandler = defineHandler({
  param: z.object({ index: z.literal('grappler') }),
  response: FeatSchema,
})

export const getApiFeaturesIndexHandler = defineHandler({
  param: z.object({ index: z.string() }),
  response: FeatureSchema,
})

export const getApiLanguagesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['abyssal'] }),
  }),
  response: LanguageSchema,
})

export const getApiMagicItemsIndexHandler = defineHandler({
  param: z.object({ index: z.string() }),
  response: MagicItemSchema,
})

export const getApiMagicSchoolsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'abjuration',
        'conjuration',
        'divination',
        'enchantment',
        'evocation',
        'illusion',
        'necromancy',
        'transmutation',
      ])
      .meta({ examples: ['abjuration'] }),
  }),
  response: MagicSchoolSchema,
})

export const getApiMonstersHandler = defineHandler({
  query: z.object({
    challenge_rating: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          ),
        ),
      )
      .exactOptional(),
  }),
  response: APIReferenceListSchema,
})

export const getApiMonstersIndexHandler = defineHandler({
  param: z.object({ index: z.string().meta({ examples: ['aboleth'] }) }),
  response: MonsterSchema,
})

export const getApiProficienciesIndexHandler = defineHandler({
  param: z.object({ index: z.string().meta({ examples: ['medium-armor'] }) }),
  response: ProficiencySchema,
})

export const getApiRacesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ])
      .meta({ examples: ['elf'] }),
  }),
  response: RaceSchema,
})

export const getApiRacesIndexProficienciesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ])
      .meta({ examples: ['elf'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiRacesIndexSubracesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ])
      .meta({ examples: ['elf'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiRacesIndexTraitsHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ])
      .meta({ examples: ['elf'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiRuleSectionsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['traps'] }),
  }),
  response: RuleSectionSchema,
})

export const getApiRulesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
        'adventuring',
        'appendix',
        'combat',
        'equipment',
        'spellcasting',
        'using-ability-scores',
      ])
      .meta({ examples: ['adventuring'] }),
  }),
  response: RuleSchema,
})

export const getApiSkillsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['nature'] }),
  }),
  response: SkillSchema,
})

export const getApiSpellsHandler = defineHandler({
  query: z.object({
    level: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    school: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: APIReferenceListSchema,
})

export const getApiSpellsIndexHandler = defineHandler({
  param: z.object({ index: z.string().meta({ examples: ['sacred-flame'] }) }),
  response: SpellSchema,
})

export const getApiSubclassesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['fiend'] }),
  }),
  response: SubclassSchema,
})

export const getApiSubclassesIndexFeaturesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['fiend'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubclassesIndexLevelsHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['fiend'] }),
  }),
  response: z.array(SubclassLevelResourceSchema),
})

export const getApiSubclassesIndexLevelsSubclassLevelHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['fiend'] }),
    subclass_level: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(20),
    ),
  }),
  response: SubclassLevelSchema,
})

export const getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['fiend'] }),
    subclass_level: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(0).max(20),
    ),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubracesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
      .meta({ examples: ['hill-dwarf'] }),
  }),
  response: SubraceSchema,
})

export const getApiSubracesIndexProficienciesHandler = defineHandler({
  param: z.object({
    index: z
      .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
      .meta({ examples: ['hill-dwarf'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiSubracesIndexTraitsHandler = defineHandler({
  param: z.object({
    index: z
      .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
      .meta({ examples: ['hill-dwarf'] }),
  }),
  response: APIReferenceListSchema,
})

export const getApiTraitsIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['trance'] }),
  }),
  response: TraitSchema,
})

export const getApiWeaponPropertiesIndexHandler = defineHandler({
  param: z.object({
    index: z
      .enum([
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
      ])
      .meta({ examples: ['ammunition'] }),
  }),
  response: WeaponPropertySchema,
})

export const getApiEndpointHandler = defineHandler({
  param: z.object({
    endpoint: z
      .enum([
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
      ])
      .meta({ examples: ['ability-scores'] }),
  }),
  response: APIReferenceListSchema,
})
