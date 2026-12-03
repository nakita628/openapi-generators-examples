import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const APIReferenceSchema = Schema.Struct({
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource index for shorthand searching.' }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the referenced resource.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the referenced resource.' }),
  ),
}).annotate({ description: '`APIReference`\n' })

export type APIReference = Schema.Schema.Type<typeof APIReferenceSchema>

export const APIReferenceListSchema = Schema.Struct({
  count: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Total number of resources available.' }),
  ),
  results: Schema.optionalKey(Schema.Array(APIReferenceSchema)),
}).annotate({ description: '`APIReferenceList`\n' })

export type APIReferenceList = Schema.Schema.Type<typeof APIReferenceListSchema>

export const AbilityBonusSchema = Schema.Struct({
  ability_score: Schema.optionalKey(APIReferenceSchema),
  bonus: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Bonus amount for this ability score.' }),
  ),
})

export type AbilityBonus = Schema.Schema.Type<typeof AbilityBonusSchema>

export const ResourceDescriptionSchema = Schema.Struct({
  desc: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Description of the resource.' }),
  ),
})

export type ResourceDescription = Schema.Schema.Type<typeof ResourceDescriptionSchema>

export const AbilityScoreSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    full_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'Full name of the ability score.' }),
    ),
    skills: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of skills that use this ability score.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`AbilityScore`\n' })

export type AbilityScore = Schema.Schema.Type<typeof AbilityScoreSchema>

export const AlignmentSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    abbreviation: Schema.optionalKey(
      Schema.String.annotate({ description: 'Abbreviation/initials/acronym for the alignment.' }),
    ),
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'Brief description of the resource.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Alignment`\n' })

export type Alignment = Schema.Schema.Type<typeof AlignmentSchema>

export const AreaOfEffectSchema = Schema.Struct({
  size: Schema.optionalKey(Schema.Number),
  type: Schema.optionalKey(Schema.Literals(['sphere', 'cone', 'cylinder', 'line', 'cube'])),
})

export type AreaOfEffect = Schema.Schema.Type<typeof AreaOfEffectSchema>

export const CostSchema = Schema.Struct({
  quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Numerical amount of coins.' }),
  ),
  unit: Schema.optionalKey(Schema.String.annotate({ description: 'Unit of coinage.' })),
}).annotate({ description: '`Cost`\n' })

export type Cost = Schema.Schema.Type<typeof CostSchema>

export const ArmorSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    armor_category: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of armor this falls into.' }),
    ),
    armor_class: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'Details on how to calculate armor class.',
      }),
    ),
    cost: Schema.optionalKey(CostSchema),
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    stealth_disadvantage: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the armor gives disadvantage for Stealth.' }),
    ),
    str_minimum: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Minimum STR required to use this armor.' }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How much the equipment weighs.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Armor`\n' })

export type Armor = Schema.Schema.Type<typeof ArmorSchema>

export const DamageSchema = Schema.Struct({
  damage_dice: Schema.optionalKey(Schema.String),
  damage_type: Schema.optionalKey(APIReferenceSchema),
}).annotate({ description: '`Damage`\n' })

export type Damage = Schema.Schema.Type<typeof DamageSchema>

export const DCSchema = Schema.Struct({
  dc_type: Schema.optionalKey(APIReferenceSchema),
  dc_value: Schema.optionalKey(Schema.Number.annotate({ description: 'Value to beat' })),
  success_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"',
    }),
  ),
}).annotate({ description: '`DC`\n' })

export type DC = Schema.Schema.Type<typeof DCSchema>

type ChoiceType = {
  choose?: number
  desc?: string
  from?: Schema.Schema.Type<typeof OptionSetSchema>
  type?: string
}

export const ChoiceSchema: Schema.Codec<ChoiceType, unknown> = Schema.Struct({
  choose: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number of items to pick from the list.' }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of the choice to be made.' }),
  ),
  from: Schema.optionalKey(Schema.suspend(() => OptionSetSchema)),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the resources to choose from.' }),
  ),
}).annotate({ description: '`Choice`\n' })

export type Choice = Schema.Schema.Type<typeof ChoiceSchema>

type OptionSetType =
  | { option_set_type?: string; options_array?: readonly Schema.Schema.Type<typeof OptionSchema>[] }
  | { equipment_category?: Schema.Schema.Type<typeof APIReferenceSchema>; option_set_type?: string }
  | { option_set_type?: string; resource_list?: string }

export const OptionSetSchema: Schema.Codec<OptionSetType, unknown> = Schema.Union([
  Schema.Struct({
    option_set_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option set; determines other attributes.' }),
    ),
    options_array: Schema.optionalKey(
      Schema.Array(Schema.suspend(() => OptionSchema)).annotate({
        description: 'Array of options to choose from.',
      }),
    ),
  }),
  Schema.Struct({
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    option_set_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option set; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    option_set_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option set; determines other attributes.' }),
    ),
    resource_list: Schema.optionalKey(
      Schema.String.annotate({
        description: 'A reference (by URL) to a collection in the database.',
      }),
    ),
  }),
]).annotate({ description: '`Option Set`\n' })

export type OptionSet = Schema.Schema.Type<typeof OptionSetSchema>

type OptionType =
  | { item?: Schema.Schema.Type<typeof APIReferenceSchema>; option_type?: string }
  | {
      action_name?: string
      count?: number
      option_type?: string
      type?: 'melee' | 'ranged' | 'ability' | 'magic'
    }
  | { items?: readonly OptionType[]; option_type?: string }
  | { choice?: Schema.Schema.Type<typeof ChoiceSchema>; option_type?: string }
  | { option_type?: string; string?: string }
  | {
      alignments?: readonly Schema.Schema.Type<typeof APIReferenceSchema>[]
      desc?: string
      option_type?: string
    }
  | { count?: number; of?: Schema.Schema.Type<typeof APIReferenceSchema>; option_type?: string }
  | {
      ability_score?: Schema.Schema.Type<typeof APIReferenceSchema>
      minimum_score?: number
      option_type?: string
    }
  | {
      ability_score?: Schema.Schema.Type<typeof APIReferenceSchema>
      bonus?: number
      option_type?: string
    }
  | {
      damage?: readonly Schema.Schema.Type<typeof DamageSchema>[]
      dc?: Schema.Schema.Type<typeof DCSchema>
      name?: string
      option_type?: string
    }
  | {
      damage_dice?: string
      damage_type?: Schema.Schema.Type<typeof APIReferenceSchema>
      notes?: string
      option_type?: string
    }

export const OptionSchema: Schema.Codec<OptionType, unknown> = Schema.Union([
  Schema.Struct({
    item: Schema.optionalKey(APIReferenceSchema),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    action_name: Schema.optionalKey(
      Schema.String.annotate({ description: 'The name of the action.' }),
    ),
    count: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The number of times this action can be repeated if chosen.',
      }),
    ),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
    type: Schema.optionalKey(
      Schema.Literals(['melee', 'ranged', 'ability', 'magic']).annotate({
        description: 'For attack options that can be melee, ranged, abilities, or thrown.',
      }),
    ),
  }),
  Schema.Struct({
    items: Schema.optionalKey(Schema.Array(Schema.suspend(() => OptionSchema))),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    choice: Schema.optionalKey(Schema.suspend(() => ChoiceSchema)),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
    string: Schema.optionalKey(Schema.String.annotate({ description: 'The string.' })),
  }),
  Schema.Struct({
    alignments: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'A list of alignments of those who might follow the ideal.',
      }),
    ),
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'A description of the ideal.' }),
    ),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    count: Schema.optionalKey(Schema.Number.annotate({ description: 'Count' })),
    of: Schema.optionalKey(APIReferenceSchema),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    ability_score: Schema.optionalKey(APIReferenceSchema),
    minimum_score: Schema.optionalKey(
      Schema.Number.annotate({
        description: 'The minimum score required to satisfy the prerequisite.',
      }),
    ),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    ability_score: Schema.optionalKey(APIReferenceSchema),
    bonus: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The bonus being applied to the ability score' }),
    ),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    damage: Schema.optionalKey(
      Schema.Array(DamageSchema).annotate({
        description: 'Damage dealt by the breath attack, if any.',
      }),
    ),
    dc: Schema.optionalKey(DCSchema),
    name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the breath' })),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
  Schema.Struct({
    damage_dice: Schema.optionalKey(
      Schema.String.annotate({ description: 'Damage expressed in dice (e.g. "13d6").' }),
    ),
    damage_type: Schema.optionalKey(APIReferenceSchema),
    notes: Schema.optionalKey(
      Schema.String.annotate({ description: 'Information regarding the damage.' }),
    ),
    option_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Type of option; determines other attributes.' }),
    ),
  }),
]).annotate({ description: '`Option`\n' })

export type Option = Schema.Schema.Type<typeof OptionSchema>

export const BackgroundSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    bonds: Schema.optionalKey(ChoiceSchema),
    feature: Schema.optionalKey(
      Schema.Struct({
        desc: Schema.optionalKey(Schema.Array(Schema.String)),
        name: Schema.optionalKey(Schema.String),
      }).annotate({ description: 'Special feature granted to new characters of this background.' }),
    ),
    flaws: Schema.optionalKey(ChoiceSchema),
    ideals: Schema.optionalKey(ChoiceSchema),
    language_options: Schema.optionalKey(ChoiceSchema),
    personality_traits: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description: 'Choice of personality traits for this background.',
      }),
    ),
    starting_equipment: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting equipment for all new characters of this background.',
      }),
    ),
    starting_equipment_options: Schema.optionalKey(ChoiceSchema),
    starting_proficiencies: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting proficiencies for all new characters of this background.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Background`\n' })

export type Background = Schema.Schema.Type<typeof BackgroundSchema>

export const PrerequisiteSchema = Schema.Struct({
  ability_score: Schema.optionalKey(APIReferenceSchema),
  minimum_score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Minimum score to meet the prerequisite.' }),
  ),
}).annotate({ description: '`Prerequisite`\n' })

export type Prerequisite = Schema.Schema.Type<typeof PrerequisiteSchema>

export const MulticlassingSchema = Schema.Struct({
  prerequisite_options: Schema.optionalKey(
    Schema.Array(ChoiceSchema).annotate({
      description: 'List of choices of prerequisites to meet for.',
    }),
  ),
  prerequisites: Schema.optionalKey(
    Schema.Array(PrerequisiteSchema).annotate({
      description: 'List of prerequisites that must be met.',
    }),
  ),
  proficiencies: Schema.optionalKey(
    Schema.Array(APIReferenceSchema).annotate({
      description: 'List of proficiencies available when multiclassing.',
    }),
  ),
  proficiency_choices: Schema.optionalKey(
    Schema.Array(ChoiceSchema).annotate({
      description: 'List of choices of proficiencies that are given when multiclassing.',
    }),
  ),
}).annotate({ description: '`Multiclassing`\n' })

export type Multiclassing = Schema.Schema.Type<typeof MulticlassingSchema>

export const SpellcastingSchema = Schema.Struct({
  info: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        desc: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({ description: 'Feature description.' }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Feature name.' })),
      }),
    ).annotate({ description: "Descriptions of the class' ability to cast spells." }),
  ),
  level: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Level at which the class can start using its spellcasting abilities.',
    }),
  ),
  spellcasting_ability: Schema.optionalKey(
    APIReferenceSchema.annotate({
      description: 'Reference to the `AbilityScore` used for spellcasting by the class.',
    }),
  ),
}).annotate({ description: '`Spellcasting`\n' })

export type Spellcasting = Schema.Schema.Type<typeof SpellcastingSchema>

export const ClassSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    class_levels: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL of the level resource for the class.' }),
    ),
    hit_die: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Hit die of the class. (ex: 12 == 1d12).' }),
    ),
    multi_classing: Schema.optionalKey(MulticlassingSchema),
    proficiencies: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of starting proficiencies for all new characters of this class.',
      }),
    ),
    proficiency_choices: Schema.optionalKey(
      Schema.Array(ChoiceSchema).annotate({
        description: 'List of choices of starting proficiencies.',
      }),
    ),
    saving_throws: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Saving throws the class is proficient in.',
      }),
    ),
    spellcasting: Schema.optionalKey(SpellcastingSchema),
    spells: Schema.optionalKey(
      Schema.String.annotate({ description: 'URL of the spell resource list for the class.' }),
    ),
    starting_equipment: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          equipment: Schema.optionalKey(APIReferenceSchema),
          quantity: Schema.optionalKey(Schema.Number),
        }),
      ).annotate({
        description: 'List of equipment and their quantities all players of the class start with.',
      }),
    ),
    starting_equipment_options: Schema.optionalKey(
      Schema.Array(ChoiceSchema).annotate({
        description: 'List of choices of starting equipment.',
      }),
    ),
    subclasses: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of all possible subclasses this class can specialize in.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Class`\n' })

export type Class = Schema.Schema.Type<typeof ClassSchema>

export const ClassLevelSchema = Schema.Struct({
  ability_score_bonuses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total number of ability score bonuses gained, added from previous levels.',
    }),
  ),
  class_specific: Schema.optionalKey(
    Schema.Union([
      Schema.Struct({
        brutal_critical_dice: Schema.optionalKey(Schema.Number),
        rage_count: Schema.optionalKey(Schema.Number),
        rage_damage_bonus: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Barbarian Class Specific Features' }),
      Schema.Struct({
        bardic_inspiration_dice: Schema.optionalKey(Schema.Number),
        magical_secrets_max_5: Schema.optionalKey(Schema.Number),
        magical_secrets_max_7: Schema.optionalKey(Schema.Number),
        magical_secrets_max_9: Schema.optionalKey(Schema.Number),
        song_of_rest_die: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Bard Class Specific Features' }),
      Schema.Struct({
        channel_divinity_charges: Schema.optionalKey(Schema.Number),
        destroy_undead_cr: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Cleric Class Specific Features' }),
      Schema.Struct({
        wild_shape_fly: Schema.optionalKey(Schema.Boolean),
        wild_shape_max_cr: Schema.optionalKey(Schema.Number),
        wild_shape_swim: Schema.optionalKey(Schema.Boolean),
      }).annotate({ description: 'Druid Class Specific Features' }),
      Schema.Struct({
        action_surges: Schema.optionalKey(Schema.Number),
        extra_attacks: Schema.optionalKey(Schema.Number),
        indomitable_uses: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Fighter Class Specific Features' }),
      Schema.Struct({
        ki_points: Schema.optionalKey(Schema.Number),
        martial_arts: Schema.optionalKey(
          Schema.Struct({
            dice_count: Schema.optionalKey(Schema.Number),
            dice_value: Schema.optionalKey(Schema.Number),
          }),
        ),
        unarmored_movement: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Monk Class Specific Features' }),
      Schema.Struct({ aura_range: Schema.optionalKey(Schema.Number) }).annotate({
        description: 'Paladin Class Specific Features',
      }),
      Schema.Struct({
        favored_enemies: Schema.optionalKey(Schema.Number),
        favored_terrain: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Bard Ranger Specific Features' }),
      Schema.Struct({
        sneak_attack: Schema.optionalKey(
          Schema.Struct({
            dice_count: Schema.optionalKey(Schema.Number),
            dice_value: Schema.optionalKey(Schema.Number),
          }),
        ),
      }).annotate({ description: 'Bard Rogue Specific Features' }),
      Schema.Struct({
        creating_spell_slots: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              sorcery_point_cost: Schema.optionalKey(Schema.Number),
              spell_slot_level: Schema.optionalKey(Schema.Number),
            }),
          ),
        ),
        metamagic_known: Schema.optionalKey(Schema.Number),
        sorcery_points: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Bard Sorcerer Specific Features' }),
      Schema.Struct({
        invocations_known: Schema.optionalKey(Schema.Number),
        mystic_arcanum_level_6: Schema.optionalKey(Schema.Number),
        mystic_arcanum_level_7: Schema.optionalKey(Schema.Number),
        mystic_arcanum_level_8: Schema.optionalKey(Schema.Number),
        mystic_arcanum_level_9: Schema.optionalKey(Schema.Number),
      }).annotate({ description: 'Bard Warlock Specific Features' }),
      Schema.Struct({ arcane_recover_levels: Schema.optionalKey(Schema.Number) }).annotate({
        description: 'Wizard Class Specific Features',
      }),
    ]).annotate({
      description:
        'Class specific information such as dice values for bard songs and number of warlock invocations.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(APIReferenceSchema).annotate({
      description: 'Features automatically gained at this level.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource index for shorthand searching.' }),
  ),
  level: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number value for the current level object.' }),
  ),
  prof_bonus: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Proficiency bonus for this class at the specified level.',
    }),
  ),
  spellcasting: Schema.optionalKey(
    Schema.Struct({
      cantrips_known: Schema.optionalKey(Schema.Number),
      spell_slots_level_1: Schema.optionalKey(Schema.Number),
      spell_slots_level_2: Schema.optionalKey(Schema.Number),
      spell_slots_level_3: Schema.optionalKey(Schema.Number),
      spell_slots_level_4: Schema.optionalKey(Schema.Number),
      spell_slots_level_5: Schema.optionalKey(Schema.Number),
      spell_slots_level_6: Schema.optionalKey(Schema.Number),
      spell_slots_level_7: Schema.optionalKey(Schema.Number),
      spell_slots_level_8: Schema.optionalKey(Schema.Number),
      spell_slots_level_9: Schema.optionalKey(Schema.Number),
      spells_known: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Summary of spells known at this level.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the referenced resource.' }),
  ),
}).annotate({ description: '`ClassLevel`\n' })

export type ClassLevel = Schema.Schema.Type<typeof ClassLevelSchema>

export const ConditionSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Condition`\n' })

export type Condition = Schema.Schema.Type<typeof ConditionSchema>

export const DamageAtCharacterLevelSchema = Schema.Struct({
  damage_at_character_level: Schema.optionalKey(Schema.Unknown),
  damage_type: Schema.optionalKey(APIReferenceSchema),
}).annotate({ description: "'Spell Damage'\n" })

export type DamageAtCharacterLevel = Schema.Schema.Type<typeof DamageAtCharacterLevelSchema>

export const DamageAtSlotLevelSchema = Schema.Struct({
  damage_at_slot_level: Schema.optionalKey(Schema.Unknown),
  damage_type: Schema.optionalKey(APIReferenceSchema),
}).annotate({ description: "'Spell Damage'\n" })

export type DamageAtSlotLevel = Schema.Schema.Type<typeof DamageAtSlotLevelSchema>

export const DamageTypeSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`DamageType`\n' })

export type DamageType = Schema.Schema.Type<typeof DamageTypeSchema>

export const WeaponSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    category_range: Schema.optionalKey(
      Schema.String.annotate({ description: 'A combination of weapon_category and weapon_range.' }),
    ),
    cost: Schema.optionalKey(CostSchema),
    damage: Schema.optionalKey(DamageSchema),
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    properties: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'A list of the properties this weapon has.',
      }),
    ),
    range: Schema.optionalKey(
      Schema.Struct({
        long: Schema.optionalKey(
          Schema.Number.annotate({ description: "The weapon's long range in feet." }),
        ),
        normal: Schema.optionalKey(
          Schema.Number.annotate({ description: "The weapon's normal range in feet." }),
        ),
      }),
    ),
    two_handed_damage: Schema.optionalKey(DamageSchema),
    weapon_category: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of weapon this falls into.' }),
    ),
    weapon_range: Schema.optionalKey(
      Schema.String.annotate({ description: 'Whether this is a Melee or Ranged weapon.' }),
    ),
    weight: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How much the equipment weighs.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Weapon`\n' })

export type Weapon = Schema.Schema.Type<typeof WeaponSchema>

export const GearSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    cost: Schema.optionalKey(CostSchema),
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    gear_category: Schema.optionalKey(APIReferenceSchema),
    weight: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How much the equipment weighs.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Gear`\n' })

export type Gear = Schema.Schema.Type<typeof GearSchema>

export const EquipmentPackSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    contents: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'The list of adventuring gear in the pack.',
      }),
    ),
    cost: Schema.optionalKey(CostSchema),
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    gear_category: Schema.optionalKey(APIReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`EquipmentPack`\n' })

export type EquipmentPack = Schema.Schema.Type<typeof EquipmentPackSchema>

export const EquipmentSchema = Schema.Union([
  WeaponSchema,
  ArmorSchema,
  GearSchema,
  EquipmentPackSchema,
]).annotate({ description: '`Equipment`\n' })

export type Equipment = Schema.Schema.Type<typeof EquipmentSchema>

export const EquipmentCategorySchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    equipment: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'A list of the equipment that falls into this category.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`EquipmentCategory`\n' })

export type EquipmentCategory = Schema.Schema.Type<typeof EquipmentCategorySchema>

export const FeatSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    prerequisites: Schema.optionalKey(
      Schema.Array(PrerequisiteSchema).annotate({
        description: 'An object of APIReferences to ability scores and minimum scores.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Feat`\n' })

export type Feat = Schema.Schema.Type<typeof FeatSchema>

export const FeatureSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    class: Schema.optionalKey(APIReferenceSchema),
    feature_specific: Schema.optionalKey(
      Schema.Unknown.annotate({ description: 'Information specific to this feature.' }),
    ),
    level: Schema.optionalKey(
      Schema.Number.annotate({ description: 'The level this feature is gained.' }),
    ),
    parent: Schema.optionalKey(APIReferenceSchema),
    prerequisites: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            level: Schema.optionalKey(Schema.Number),
            type: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            feature: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
          }),
          Schema.Struct({
            spell: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
          }),
        ]),
      ).annotate({
        description: 'The prerequisites for this feature.',
        jsonSchemaExamples: [
          [
            { level: 3, type: 'level' },
            { feature: 'martial-archetype', type: 'feature' },
            { spell: 'shield', type: 'spell' },
          ],
        ],
      }),
    ),
    subclass: Schema.optionalKey(APIReferenceSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Feature`\n' })

export type Feature = Schema.Schema.Type<typeof FeatureSchema>

export const LanguageSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'Brief description of the language.' }),
    ),
    script: Schema.optionalKey(
      Schema.String.annotate({ description: 'Script used for writing in the language.' }),
    ),
    type: Schema.optionalKey(Schema.Literals(['Standard', 'Exotic'])),
    typical_speakers: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of races that tend to speak the language.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Language`\n' })

export type Language = Schema.Schema.Type<typeof LanguageSchema>

export const MagicItemSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    equipment_category: Schema.optionalKey(APIReferenceSchema),
    rarity: Schema.optionalKey(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.Literals([
            'Varies',
            'Common',
            'Uncommon',
            'Rare',
            'Very Rare',
            'Legendary',
            'Artifact',
          ]).annotate({ description: 'The rarity of the item.' }),
        ),
      }),
    ),
    variant: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether this is a variant or not' }),
    ),
    variants: Schema.optionalKey(Schema.Array(APIReferenceSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`MagicItem`\n' })

export type MagicItem = Schema.Schema.Type<typeof MagicItemSchema>

export const MagicSchoolSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'Brief description of the resource.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`MagicSchool`\n' })

export type MagicSchool = Schema.Schema.Type<typeof MagicSchoolSchema>

export const MonsterSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    charisma: Schema.optionalKey(
      Schema.Number.annotate({
        description: "A monster's ability to charm or intimidate a player.",
      }),
    ),
    constitution: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How sturdy a monster is."' }),
    ),
    dexterity: Schema.optionalKey(
      Schema.Number.annotate({
        description: "The monster's ability for swift movement or stealth",
      }),
    ),
    intelligence: Schema.optionalKey(
      Schema.Number.annotate({ description: "The monster's ability to outsmart a player." }),
    ),
    strength: Schema.optionalKey(
      Schema.Number.annotate({ description: 'How hard a monster can hit a player.' }),
    ),
    wisdom: Schema.optionalKey(
      Schema.Number.annotate({
        description: "A monster's ability to ascertain the player's plan.",
      }),
    ),
  })
  const M3 = Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          action_options: Schema.optionalKey(ChoiceSchema),
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                action_name: Schema.optionalKey(Schema.String),
                count: Schema.optionalKey(Schema.Number),
                type: Schema.optionalKey(Schema.Literals(['melee', 'ranged', 'ability', 'magic'])),
              }),
            ),
          ),
          attack_bonus: Schema.optionalKey(Schema.Number),
          attacks: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                damage: Schema.optionalKey(
                  Schema.suspend(
                    () =>
                      Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                  ),
                ),
                dc: Schema.optionalKey(DCSchema),
                name: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          damage: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                damage_dice: Schema.optionalKey(
                  Schema.String.check(Schema.isPattern(/^\d+d\d+(\+\d+)?$/)).annotate({
                    jsonSchemaExamples: ['2d6+5'],
                  }),
                ),
                damage_type: Schema.optionalKey(APIReferenceSchema),
              }).annotate({
                description: 'Damage type and dice associated with a particular attack.',
              }),
            ),
          ),
          dc: Schema.optionalKey(DCSchema),
          desc: Schema.optionalKey(Schema.String),
          multiattack_type: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          options: Schema.optionalKey(ChoiceSchema),
        }).annotate({
          description:
            'Action available to a `Monster` in addition to the standard creature actions.',
        }),
      ).annotate({
        description: 'A list of actions that are available to the monster to take during combat.',
      }),
    ),
    alignments: Schema.optionalKey(
      Schema.Literals([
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
      ]).annotate({ description: "A creature's general moral and personal attitudes." }),
    ),
    armor_class: Schema.optionalKey(
      Schema.Array(
        Schema.Union([
          Schema.Struct({
            desc: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Literal('dex')),
            value: Schema.optionalKey(Schema.Number),
          }),
          Schema.Struct({
            desc: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Literal('natural')),
            value: Schema.optionalKey(Schema.Number),
          }),
          Schema.Struct({
            armor: Schema.optionalKey(Schema.Array(APIReferenceSchema)),
            desc: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Literal('armor')),
            value: Schema.optionalKey(Schema.Number),
          }),
          Schema.Struct({
            desc: Schema.optionalKey(Schema.String),
            spell: Schema.optionalKey(APIReferenceSchema),
            type: Schema.optionalKey(Schema.Literal('spell')),
            value: Schema.optionalKey(Schema.Number),
          }),
          Schema.Struct({
            condition: Schema.optionalKey(APIReferenceSchema),
            desc: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Literal('condition')),
            value: Schema.optionalKey(Schema.Number),
          }),
        ]).annotate({ description: 'The armor class of a monster.' }),
      ).annotate({
        description: 'The difficulty for a player to successfully deal damage to a monster.',
      }),
    ),
    challenge_rating: Schema.optionalKey(
      Schema.Number.check(
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(21),
      ).annotate({
        description:
          "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
      }),
    ),
    condition_immunities: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'A list of conditions that a monster is immune to.',
      }),
    ),
    damage_immunities: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of damage types that a monster will take double damage from.',
      }),
    ),
    damage_resistances: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of damage types that a monster will take half damage from.',
      }),
    ),
    damage_vulnerabilities: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'A list of damage types that a monster will take double damage from.',
      }),
    ),
    forms: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description:
          'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
      }),
    ),
    hit_dice: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
      }),
    ),
    hit_points: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
      }),
    ),
    hit_points_roll: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
      }),
    ),
    image: Schema.optionalKey(
      Schema.String.annotate({ description: 'The image url of the monster.' }),
    ),
    languages: Schema.optionalKey(
      Schema.String.annotate({ description: 'The languages a monster is able to speak.' }),
    ),
    legendary_actions: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description:
          'A list of legendary actions that are available to the monster to take during combat.',
      }),
    ),
    proficiencies: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          proficiency: Schema.optionalKey(APIReferenceSchema),
          value: Schema.optionalKey(Schema.Number),
        }),
      ).annotate({ description: 'A list of proficiencies of a monster.' }),
    ),
    reactions: Schema.optionalKey(
      Schema.Array(Schema.Unknown).annotate({
        description: 'A list of reactions that is available to the monster to take during combat.',
      }),
    ),
    senses: Schema.optionalKey(
      Schema.Struct({
        blindsight: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
          }),
        ),
        darkvision: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A monster with darkvision can see in the dark within a specific radius.',
          }),
        ),
        passive_perception: Schema.optionalKey(
          Schema.Number.annotate({
            description: "The monster's passive perception (wisdom) score.",
          }),
        ),
        tremorsense: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
          }),
        ),
        truesight: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
          }),
        ),
      }).annotate({
        description:
          'Monsters typically have a passive perception but they might also have other senses to detect players.',
      }),
    ),
    size: Schema.optionalKey(
      Schema.Literals(['Tiny', 'Small', 'Medium', 'Large', 'Huge', 'Gargantuan']).annotate({
        description: 'The size of the monster ranging from Tiny to Gargantuan."',
      }),
    ),
    special_abilities: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          attack_bonus: Schema.optionalKey(Schema.Number),
          damage: Schema.optionalKey(
            Schema.Array(
              Schema.suspend(
                () =>
                  Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
              ),
            ),
          ),
          dc: Schema.optionalKey(DCSchema),
          desc: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
          spellcasting: Schema.optionalKey(
            Schema.Struct({
              ability: Schema.optionalKey(APIReferenceSchema),
              components_required: Schema.optionalKey(Schema.Array(Schema.String)),
              dc: Schema.optionalKey(Schema.Number),
              modifier: Schema.optionalKey(Schema.Number),
              school: Schema.optionalKey(Schema.String),
              slots: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number)),
              spells: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    level: Schema.optionalKey(Schema.Number),
                    name: Schema.optionalKey(Schema.String),
                    url: Schema.optionalKey(Schema.String),
                    usage: Schema.optionalKey(
                      Schema.suspend(
                        () =>
                          Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesSpecialAbilitiesItemsPropertiesUsage,
                      ),
                    ),
                  }),
                ),
              ),
            }),
          ),
          usage: Schema.optionalKey(
            Schema.Struct({
              rest_types: Schema.optionalKey(Schema.Array(Schema.String)),
              times: Schema.optionalKey(Schema.Number),
              type: Schema.optionalKey(
                Schema.Literals(['at will', 'per day', 'recharge after rest', 'recharge on roll']),
              ),
            }),
          ),
        }),
      ).annotate({ description: "A list of the monster's special abilities." }),
    ),
    speed: Schema.optionalKey(
      Schema.Struct({
        burrow: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
          }),
        ),
        climb: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
          }),
        ),
        fly: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster that has a flying speed can use all or part of its movement to fly.',
          }),
        ),
        swim: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
          }),
        ),
        walk: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
          }),
        ),
      }).annotate({ description: 'Speed for a monster determines how fast it can move per turn.' }),
    ),
    subtype: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The sub-category of a monster used for classification of monsters."',
      }),
    ),
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of monster.' })),
    xp: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The number of experience points (XP) a monster is worth is based on its challenge rating.',
      }),
    ),
  })
  const isAll = (
    input: unknown,
  ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
          Schema.decodeUnknownEffect(M3)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Monster`\n' })

export type Monster = Schema.Schema.Type<typeof MonsterSchema>

export const ProficiencySchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    classes: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Classes that start with this proficiency.',
      }),
    ),
    races: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Races that start with this proficiency.',
      }),
    ),
    reference: Schema.optionalKey(
      APIReferenceSchema.annotate({
        description: '`APIReference` to the full description of the related resource.\n',
      }),
    ),
    type: Schema.optionalKey(
      Schema.String.annotate({ description: 'The general category of the proficiency.' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Proficiency`\n' })

export type Proficiency = Schema.Schema.Type<typeof ProficiencySchema>

export const RaceSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    ability_bonuses: Schema.optionalKey(
      Schema.Array(AbilityBonusSchema).annotate({
        description: 'Racial bonuses to ability scores.',
      }),
    ),
    age: Schema.optionalKey(
      Schema.String.annotate({ description: 'Flavor description of possible ages for this race.' }),
    ),
    alignment: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Flavor description of likely alignments this race takes.',
      }),
    ),
    language_desc: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Flavor description of the languages this race knows.',
      }),
    ),
    languages: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting languages for all new characters of this race.',
      }),
    ),
    size: Schema.optionalKey(Schema.String.annotate({ description: 'Size class of this race.' })),
    size_description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Flavor description of height and weight for this race.',
      }),
    ),
    speed: Schema.optionalKey(
      Schema.Number.annotate({ description: 'Base move speed for this race (in feet per round).' }),
    ),
    starting_proficiencies: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting proficiencies for all new characters of this race.',
      }),
    ),
    starting_proficiency_options: Schema.optionalKey(
      ChoiceSchema.annotate({
        description: 'Starting proficiency options for all new characters of this race.',
      }),
    ),
    subraces: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'All possible subraces that this race includes.',
      }),
    ),
    traits: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Racial traits that provide benefits to its members.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Race`\n' })

export type Race = Schema.Schema.Type<typeof RaceSchema>

export const RuleSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    desc: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the rule.' })),
    subsections: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of sections for each subheading underneath the rule in the SRD.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Rule`\n' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RuleSectionSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    desc: Schema.optionalKey(Schema.String.annotate({ description: 'Description of the rule.' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`RuleSection`\n' })

export type RuleSection = Schema.Schema.Type<typeof RuleSectionSchema>

export const SkillSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({ ability_score: Schema.optionalKey(APIReferenceSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Skill`\n' })

export type Skill = Schema.Schema.Type<typeof SkillSchema>

export const SpellSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    area_of_effect: Schema.optionalKey(AreaOfEffectSchema),
    attack_type: Schema.optionalKey(
      Schema.String.annotate({ description: 'Attack type of the spell.' }),
    ),
    casting_time: Schema.optionalKey(
      Schema.String.annotate({ description: 'How long it takes for the spell to activate.' }),
    ),
    classes: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of classes that are able to learn the spell.',
      }),
    ),
    components: Schema.optionalKey(
      Schema.Array(Schema.Literals(['V', 'S', 'M'])).annotate({
        description:
          'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
      }),
    ),
    concentration: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Determines if a spell needs concentration to persist.',
      }),
    ),
    damage: Schema.optionalKey(
      Schema.Union([DamageAtCharacterLevelSchema, DamageAtSlotLevelSchema]),
    ),
    duration: Schema.optionalKey(
      Schema.String.annotate({ description: 'How long the spell effect lasts.' }),
    ),
    higher_level: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of descriptions for casting the spell at higher levels.',
      }),
    ),
    level: Schema.optionalKey(Schema.Number.annotate({ description: 'Level of the spell.' })),
    material: Schema.optionalKey(
      Schema.String.annotate({ description: 'Material component for the spell to be cast.' }),
    ),
    range: Schema.optionalKey(
      Schema.String.annotate({ description: 'Range of the spell, usually expressed in feet.' }),
    ),
    ritual: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Determines if a spell can be cast in a 10-min(in-game) ritual.',
      }),
    ),
    school: Schema.optionalKey(
      APIReferenceSchema.annotate({ description: 'Magic school this spell belongs to.' }),
    ),
    subclasses: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of subclasses that have access to the spell.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Spell`\n' })

export type Spell = Schema.Schema.Type<typeof SpellSchema>

export const SpellPrerequisiteSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    type: Schema.optionalKey(Schema.String.annotate({ description: 'The type of prerequisite.' })),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`SpellPrerequisite`\n' })

export type SpellPrerequisite = Schema.Schema.Type<typeof SpellPrerequisiteSchema>

export const SubclassSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    class: Schema.optionalKey(APIReferenceSchema),
    spells: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          prerequisites: Schema.optionalKey(Schema.Array(SpellPrerequisiteSchema)),
          spell: Schema.optionalKey(APIReferenceSchema),
        }),
      ),
    ),
    subclass_flavor: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Lore-friendly flavor text for a classes respective subclass.',
      }),
    ),
    subclass_levels: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Resource url that shows the subclass level progression.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Subclass`\n' })

export type Subclass = Schema.Schema.Type<typeof SubclassSchema>

export const SubclassLevelSchema = Schema.Struct({
  ability_score_bonuses: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Total number of ability score bonuses gained, added from previous levels.',
    }),
  ),
  classspecific: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'Class specific information such as dice values for bard songs and number of warlock invocations.',
    }),
  ),
  features: Schema.optionalKey(
    Schema.Array(APIReferenceSchema).annotate({
      description: 'List of features gained at this level.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({ description: 'Resource index for shorthand searching.' }),
  ),
  level: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Number value for the current level object.' }),
  ),
  prof_bonus: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Proficiency bonus for this class at the specified level.',
    }),
  ),
  spellcasting: Schema.optionalKey(
    Schema.Struct({
      cantrips_known: Schema.optionalKey(Schema.Number),
      spell_slots_level_1: Schema.optionalKey(Schema.Number),
      spell_slots_level_2: Schema.optionalKey(Schema.Number),
      spell_slots_level_3: Schema.optionalKey(Schema.Number),
      spell_slots_level_4: Schema.optionalKey(Schema.Number),
      spell_slots_level_5: Schema.optionalKey(Schema.Number),
      spell_slots_level_6: Schema.optionalKey(Schema.Number),
      spell_slots_level_7: Schema.optionalKey(Schema.Number),
      spell_slots_level_8: Schema.optionalKey(Schema.Number),
      spell_slots_level_9: Schema.optionalKey(Schema.Number),
      spells_known: Schema.optionalKey(Schema.Number),
    }).annotate({ description: 'Summary of spells known at this level.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL of the referenced resource.' }),
  ),
}).annotate({ description: '`SubclassLevel`\n' })

export type SubclassLevel = Schema.Schema.Type<typeof SubclassLevelSchema>

export const SubclassLevelResourceSchema = Schema.Struct({
  class: Schema.optionalKey(APIReferenceSchema),
  features: Schema.optionalKey(Schema.Array(APIReferenceSchema)),
  index: Schema.optionalKey(Schema.String),
  level: Schema.optionalKey(Schema.Number),
  subclass: Schema.optionalKey(APIReferenceSchema),
  url: Schema.optionalKey(Schema.String),
})

export type SubclassLevelResource = Schema.Schema.Type<typeof SubclassLevelResourceSchema>

export const SubraceSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = Schema.Struct({
    ability_bonuses: Schema.optionalKey(
      Schema.Array(AbilityBonusSchema).annotate({
        description: 'Additional ability bonuses for the subrace.',
      }),
    ),
    desc: Schema.optionalKey(
      Schema.String.annotate({ description: 'Description of the subrace.' }),
    ),
    language_options: Schema.optionalKey(
      ChoiceSchema.annotate({ description: 'Starting languages to choose from for the subrace.' }),
    ),
    languages: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting languages for all new characters of the subrace.',
      }),
    ),
    race: Schema.optionalKey(
      APIReferenceSchema.annotate({ description: 'Parent race for the subrace.' }),
    ),
    racial_traits: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of traits that for the subrace.',
      }),
    ),
    starting_proficiencies: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'Starting proficiencies for all new characters of the subrace.',
      }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Subrace`\n' })

export type Subrace = Schema.Schema.Type<typeof SubraceSchema>

export const TraitSchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const M2 = Schema.Struct({
    language_options: Schema.optionalKey(ChoiceSchema),
    proficiencies: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of `Proficiencies` this trait grants.',
      }),
    ),
    proficiency_choices: Schema.optionalKey(ChoiceSchema),
    races: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of `Races` that have access to the trait.',
      }),
    ),
    subraces: Schema.optionalKey(
      Schema.Array(APIReferenceSchema).annotate({
        description: 'List of `Subraces` that have access to the trait.',
      }),
    ),
    trait_specific: Schema.optionalKey(
      Schema.Union([
        ChoiceSchema,
        ChoiceSchema,
        Schema.Struct({
          'breath-weapon': Schema.optionalKey(
            Schema.Struct({
              area_of_effect: Schema.optionalKey(AreaOfEffectSchema),
              damage: Schema.optionalKey(
                Schema.Struct({
                  damage_at_character_level: Schema.optionalKey(
                    Schema.Record(Schema.String, Schema.String),
                  ),
                  damage_type: Schema.optionalKey(APIReferenceSchema),
                }),
              ),
              dc: Schema.optionalKey(DCSchema),
              desc: Schema.optionalKey(Schema.String),
              name: Schema.optionalKey(Schema.String),
              usage: Schema.optionalKey(
                Schema.Struct({
                  times: Schema.optionalKey(Schema.Number),
                  type: Schema.optionalKey(Schema.String),
                }).annotate({
                  description: 'Description of the usage constraints of this action.',
                }),
              ),
            }).annotate({
              description: 'The breath weapon action associated with a draconic ancestry.',
            }),
          ),
          'damage-type': Schema.optionalKey(
            APIReferenceSchema.annotate({
              description: 'A damage type associated with this trait.',
            }),
          ),
        }),
      ]).annotate({ description: 'Information specific to this trait' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
          Schema.decodeUnknownEffect(M2)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: '`Trait`\n' })

export type Trait = Schema.Schema.Type<typeof TraitSchema>

export const WeaponPropertySchema = (() => {
  const M0 = APIReferenceSchema
  const M1 = ResourceDescriptionSchema
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ description: 'WeaponProperty' })

export type WeaponProperty = Schema.Schema.Type<typeof WeaponPropertySchema>

export const ErrorResponseSchema = Schema.Struct({ error: Schema.String })

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const AbilityScoreIndexParamsSchema = Schema.Literals([
  'cha',
  'con',
  'dex',
  'int',
  'str',
  'wis',
]).annotate({ jsonSchemaExamples: ['cha'] })
export const AlignmentIndexParamsSchema = Schema.Literals([
  'chaotic-neutral',
  'chaotic-evil',
  'chaotic-good',
  'lawful-neutral',
  'lawful-evil',
  'lawful-good',
  'neutral',
  'neutral-evil',
  'neutral-good',
]).annotate({ jsonSchemaExamples: ['chaotic-neutral'] })
export const BackgroundIndexParamsSchema = Schema.Literal('acolyte').annotate({
  jsonSchemaExamples: ['acolyte'],
})
export const BaseEndpointIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['ability-scores'] })
export const ChallengeRatingFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    ),
  ),
)
export const ClassIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['paladin'] })
export const ClassLevelParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
  .annotate({ jsonSchemaExamples: [3] })
export const ConditionIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['blinded'] })
export const DamageTypeIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['acid'] })
export const EquipmentIndexParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['club'] })
export const FeatureIndexParamsSchema = Schema.String
export const LanguageIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['abyssal'] })
export const LevelFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    ),
  ),
)
export const LevelsSubclassFilterParamsSchema = Schema.String
export const MagicSchoolIndexParamsSchema = Schema.Literals([
  'abjuration',
  'conjuration',
  'divination',
  'enchantment',
  'evocation',
  'illusion',
  'necromancy',
  'transmutation',
]).annotate({ jsonSchemaExamples: ['abjuration'] })
export const MonsterIndexParamsSchema = Schema.String.annotate({ jsonSchemaExamples: ['aboleth'] })
export const ProficiencyIndexParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['medium-armor'],
})
export const RaceIndexParamsSchema = Schema.Literals([
  'dragonborn',
  'dwarf',
  'elf',
  'gnome',
  'half-elf',
  'half-orc',
  'halfling',
  'human',
  'tiefling',
]).annotate({ jsonSchemaExamples: ['elf'] })
export const RuleIndexParamsSchema = Schema.Literals([
  'adventuring',
  'appendix',
  'combat',
  'equipment',
  'spellcasting',
  'using-ability-scores',
]).annotate({ jsonSchemaExamples: ['adventuring'] })
export const RuleSectionIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['traps'] })
export const SchoolFilterParamsSchema = Schema.Unknown.pipe(
  Schema.decodeTo(
    Schema.Unknown,
    SchemaTransformation.transform<unknown, unknown>({
      decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
      encode: (output) => output,
    }),
  ),
  Schema.decodeTo(Schema.Array(Schema.String)),
)
export const SkillIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['nature'] })
export const SpellIndexParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['sacred-flame'],
})
export const SpellLevelParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9))
  .annotate({ jsonSchemaExamples: [4] })
export const SubclassIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['fiend'] })
export const SubraceIndexParamsSchema = Schema.Literals([
  'high-elf',
  'hill-dwarf',
  'lightfoot-halfling',
  'rock-gnome',
]).annotate({ jsonSchemaExamples: ['hill-dwarf'] })
export const TraitIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['trance'] })
export const WeaponPropertyIndexParamsSchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['ammunition'] })

export const getApiHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Record(Schema.String, Schema.String)),
})

export const getApiAbilityScoresIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals(['cha', 'con', 'dex', 'int', 'str', 'wis']).annotate({
        jsonSchemaExamples: ['cha'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AbilityScoreSchema),
})

export const getApiAlignmentsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'chaotic-neutral',
        'chaotic-evil',
        'chaotic-good',
        'lawful-neutral',
        'lawful-evil',
        'lawful-good',
        'neutral',
        'neutral-evil',
        'neutral-good',
      ]).annotate({ jsonSchemaExamples: ['chaotic-neutral'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlignmentSchema),
})

export const getApiBackgroundsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literal('acolyte').annotate({ jsonSchemaExamples: ['acolyte'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(BackgroundSchema),
})

export const getApiClassesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClassSchema),
})

export const getApiClassesIndexFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiClassesIndexLevelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ subclass: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(ClassLevelSchema)),
})

export const getApiClassesIndexLevelsClassLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
      class_level: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
        .annotate({ jsonSchemaExamples: [3] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClassLevelSchema),
})

export const getApiClassesIndexLevelsClassLevelFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
      class_level: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
        .annotate({ jsonSchemaExamples: [3] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiClassesIndexLevelsSpellLevelSpellsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
      spell_level: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9))
        .annotate({ jsonSchemaExamples: [4] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiClassesIndexMultiClassingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MulticlassingSchema),
})

export const getApiClassesIndexProficienciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiClassesIndexSpellcastingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SpellcastingSchema),
})

export const getApiClassesIndexSpellsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiClassesIndexSubclassesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['paladin'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiConditionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['blinded'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ConditionSchema),
})

export const getApiDamageTypesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['acid'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DamageTypeSchema),
})

export const getApiEquipmentCategoriesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })),
  response: Schema.toStandardSchemaV1(EquipmentCategorySchema),
})

export const getApiEquipmentIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['club'] }) }),
  ),
  response: Schema.toStandardSchemaV1(EquipmentSchema),
})

export const getApiFeatsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.Literal('grappler') })),
  response: Schema.toStandardSchemaV1(FeatSchema),
})

export const getApiFeaturesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })),
  response: Schema.toStandardSchemaV1(FeatureSchema),
})

export const getApiLanguagesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['abyssal'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(LanguageSchema),
})

export const getApiMagicItemsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String })),
  response: Schema.toStandardSchemaV1(MagicItemSchema),
})

export const getApiMagicSchoolsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'abjuration',
        'conjuration',
        'divination',
        'enchantment',
        'evocation',
        'illusion',
        'necromancy',
        'transmutation',
      ]).annotate({ jsonSchemaExamples: ['abjuration'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MagicSchoolSchema),
})

export const getApiMonstersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      challenge_rating: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiMonstersIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['aboleth'] }) }),
  ),
  response: Schema.toStandardSchemaV1(MonsterSchema),
})

export const getApiProficienciesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['medium-armor'] }) }),
  ),
  response: Schema.toStandardSchemaV1(ProficiencySchema),
})

export const getApiRacesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]).annotate({ jsonSchemaExamples: ['elf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RaceSchema),
})

export const getApiRacesIndexProficienciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]).annotate({ jsonSchemaExamples: ['elf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiRacesIndexSubracesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]).annotate({ jsonSchemaExamples: ['elf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiRacesIndexTraitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'dragonborn',
        'dwarf',
        'elf',
        'gnome',
        'half-elf',
        'half-orc',
        'halfling',
        'human',
        'tiefling',
      ]).annotate({ jsonSchemaExamples: ['elf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiRuleSectionsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['traps'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleSectionSchema),
})

export const getApiRulesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'adventuring',
        'appendix',
        'combat',
        'equipment',
        'spellcasting',
        'using-ability-scores',
      ]).annotate({ jsonSchemaExamples: ['adventuring'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(RuleSchema),
})

export const getApiSkillsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['nature'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SkillSchema),
})

export const getApiSpellsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      level: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      school: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiSpellsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['sacred-flame'] }) }),
  ),
  response: Schema.toStandardSchemaV1(SpellSchema),
})

export const getApiSubclassesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['fiend'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubclassSchema),
})

export const getApiSubclassesIndexFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['fiend'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiSubclassesIndexLevelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['fiend'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(SubclassLevelResourceSchema)),
})

export const getApiSubclassesIndexLevelsSubclassLevelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['fiend'] }),
      subclass_level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(20)),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubclassLevelSchema),
})

export const getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['fiend'] }),
      subclass_level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20)),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiSubracesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'high-elf',
        'hill-dwarf',
        'lightfoot-halfling',
        'rock-gnome',
      ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(SubraceSchema),
})

export const getApiSubracesIndexProficienciesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'high-elf',
        'hill-dwarf',
        'lightfoot-halfling',
        'rock-gnome',
      ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiSubracesIndexTraitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
        'high-elf',
        'hill-dwarf',
        'lightfoot-halfling',
        'rock-gnome',
      ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})

export const getApiTraitsIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['trance'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(TraitSchema),
})

export const getApiWeaponPropertiesIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      index: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['ammunition'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(WeaponPropertySchema),
})

export const getApiEndpointHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.Literals([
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
      ]).annotate({ jsonSchemaExamples: ['ability-scores'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(APIReferenceListSchema),
})
