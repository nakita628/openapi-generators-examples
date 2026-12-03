import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const APIReferenceSchema = Type.Object(
  {
    index: Type.Optional(Type.String({ description: 'Resource index for shorthand searching.' })),
    name: Type.Optional(Type.String({ description: 'Name of the referenced resource.' })),
    url: Type.Optional(Type.String({ description: 'URL of the referenced resource.' })),
  },
  { ref: 'APIReference', description: '`APIReference`\n' },
)

export type APIReference = Static<typeof APIReferenceSchema>

export const APIReferenceListSchema = Type.Object(
  {
    count: Type.Optional(Type.Number({ description: 'Total number of resources available.' })),
    results: Type.Optional(Type.Array(APIReferenceSchema)),
  },
  { ref: 'APIReferenceList', description: '`APIReferenceList`\n' },
)

export type APIReferenceList = Static<typeof APIReferenceListSchema>

export const AbilityBonusSchema = Type.Object(
  {
    ability_score: Type.Optional(APIReferenceSchema),
    bonus: Type.Optional(Type.Number({ description: 'Bonus amount for this ability score.' })),
  },
  { ref: 'AbilityBonus' },
)

export type AbilityBonus = Static<typeof AbilityBonusSchema>

export const ResourceDescriptionSchema = Type.Object(
  {
    desc: Type.Optional(Type.Array(Type.String(), { description: 'Description of the resource.' })),
  },
  { ref: 'ResourceDescription' },
)

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const AbilityScoreSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      full_name: Type.Optional(Type.String({ description: 'Full name of the ability score.' })),
      skills: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of skills that use this ability score.',
        }),
      ),
    }),
  ],
  { ref: 'AbilityScore', description: '`AbilityScore`\n' },
)

export type AbilityScore = Static<typeof AbilityScoreSchema>

export const AlignmentSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      abbreviation: Type.Optional(
        Type.String({ description: 'Abbreviation/initials/acronym for the alignment.' }),
      ),
      desc: Type.Optional(Type.String({ description: 'Brief description of the resource.' })),
    }),
  ],
  { ref: 'Alignment', description: '`Alignment`\n' },
)

export type Alignment = Static<typeof AlignmentSchema>

export const AreaOfEffectSchema = Type.Object(
  {
    size: Type.Optional(Type.Number()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('sphere'),
        Type.Literal('cone'),
        Type.Literal('cylinder'),
        Type.Literal('line'),
        Type.Literal('cube'),
      ]),
    ),
  },
  { ref: 'AreaOfEffect' },
)

export type AreaOfEffect = Static<typeof AreaOfEffectSchema>

export const CostSchema = Type.Object(
  {
    quantity: Type.Optional(Type.Number({ description: 'Numerical amount of coins.' })),
    unit: Type.Optional(Type.String({ description: 'Unit of coinage.' })),
  },
  { ref: 'Cost', description: '`Cost`\n' },
)

export type Cost = Static<typeof CostSchema>

export const ArmorSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      armor_category: Type.Optional(
        Type.String({ description: 'The category of armor this falls into.' }),
      ),
      armor_class: Type.Optional(
        Type.Record(Type.String(), Type.String(), {
          description: 'Details on how to calculate armor class.',
        }),
      ),
      cost: Type.Optional(CostSchema),
      equipment_category: Type.Optional(APIReferenceSchema),
      stealth_disadvantage: Type.Optional(
        Type.Boolean({ description: 'Whether the armor gives disadvantage for Stealth.' }),
      ),
      str_minimum: Type.Optional(
        Type.Number({ description: 'Minimum STR required to use this armor.' }),
      ),
      weight: Type.Optional(Type.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { ref: 'Armor', description: '`Armor`\n' },
)

export type Armor = Static<typeof ArmorSchema>

export const DamageSchema = Type.Object(
  { damage_dice: Type.Optional(Type.String()), damage_type: Type.Optional(APIReferenceSchema) },
  { ref: 'Damage', description: '`Damage`\n' },
)

export type Damage = Static<typeof DamageSchema>

export const DCSchema = Type.Object(
  {
    dc_type: Type.Optional(APIReferenceSchema),
    dc_value: Type.Optional(Type.Number({ description: 'Value to beat' })),
    success_type: Type.Optional(
      Type.String({
        description: 'Result of a successful save. Can be \\"none\\", \\"half\\", or \\"other\\"',
      }),
    ),
  },
  { ref: 'DC', description: '`DC`\n' },
)

export type DC = Static<typeof DCSchema>

export const ChoiceSchema = Type.Cyclic(
  {
    OptionSchema: Type.Union(
      [
        Type.Object({
          item: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          action_name: Type.Optional(Type.String({ description: 'The name of the action.' })),
          count: Type.Optional(
            Type.Number({
              description: 'The number of times this action can be repeated if chosen.',
            }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('melee'),
                Type.Literal('ranged'),
                Type.Literal('ability'),
                Type.Literal('magic'),
              ],
              {
                description: 'For attack options that can be melee, ranged, abilities, or thrown.',
              },
            ),
          ),
        }),
        Type.Object({
          items: Type.Optional(Type.Array(Type.Ref('OptionSchema'))),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          choice: Type.Optional(Type.Ref('ChoiceSchema')),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          string: Type.Optional(Type.String({ description: 'The string.' })),
        }),
        Type.Object({
          alignments: Type.Optional(
            Type.Array(APIReferenceSchema, {
              description: 'A list of alignments of those who might follow the ideal.',
            }),
          ),
          desc: Type.Optional(Type.String({ description: 'A description of the ideal.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          count: Type.Optional(Type.Number({ description: 'Count' })),
          of: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          minimum_score: Type.Optional(
            Type.Number({ description: 'The minimum score required to satisfy the prerequisite.' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          bonus: Type.Optional(
            Type.Number({ description: 'The bonus being applied to the ability score' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage: Type.Optional(
            Type.Array(DamageSchema, { description: 'Damage dealt by the breath attack, if any.' }),
          ),
          dc: Type.Optional(DCSchema),
          name: Type.Optional(Type.String({ description: 'Name of the breath' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage_dice: Type.Optional(
            Type.String({ description: 'Damage expressed in dice (e.g. "13d6").' }),
          ),
          damage_type: Type.Optional(APIReferenceSchema),
          notes: Type.Optional(Type.String({ description: 'Information regarding the damage.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
      ],
      { description: '`Option`\n' },
    ),
    OptionSetSchema: Type.Union(
      [
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          options_array: Type.Optional(
            Type.Array(Type.Ref('OptionSchema'), {
              description: 'Array of options to choose from.',
            }),
          ),
        }),
        Type.Object({
          equipment_category: Type.Optional(APIReferenceSchema),
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          resource_list: Type.Optional(
            Type.String({ description: 'A reference (by URL) to a collection in the database.' }),
          ),
        }),
      ],
      { description: '`Option Set`\n' },
    ),
    ChoiceSchema: Type.Object(
      {
        choose: Type.Optional(
          Type.Number({ description: 'Number of items to pick from the list.' }),
        ),
        desc: Type.Optional(Type.String({ description: 'Description of the choice to be made.' })),
        from: Type.Optional(Type.Ref('OptionSetSchema')),
        type: Type.Optional(Type.String({ description: 'Type of the resources to choose from.' })),
      },
      { description: '`Choice`\n' },
    ),
  },
  'ChoiceSchema',
  { ref: 'Choice' },
)

export type Choice = Static<typeof ChoiceSchema>

export const OptionSetSchema = Type.Cyclic(
  {
    OptionSchema: Type.Union(
      [
        Type.Object({
          item: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          action_name: Type.Optional(Type.String({ description: 'The name of the action.' })),
          count: Type.Optional(
            Type.Number({
              description: 'The number of times this action can be repeated if chosen.',
            }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('melee'),
                Type.Literal('ranged'),
                Type.Literal('ability'),
                Type.Literal('magic'),
              ],
              {
                description: 'For attack options that can be melee, ranged, abilities, or thrown.',
              },
            ),
          ),
        }),
        Type.Object({
          items: Type.Optional(Type.Array(Type.Ref('OptionSchema'))),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          choice: Type.Optional(Type.Ref('ChoiceSchema')),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          string: Type.Optional(Type.String({ description: 'The string.' })),
        }),
        Type.Object({
          alignments: Type.Optional(
            Type.Array(APIReferenceSchema, {
              description: 'A list of alignments of those who might follow the ideal.',
            }),
          ),
          desc: Type.Optional(Type.String({ description: 'A description of the ideal.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          count: Type.Optional(Type.Number({ description: 'Count' })),
          of: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          minimum_score: Type.Optional(
            Type.Number({ description: 'The minimum score required to satisfy the prerequisite.' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          bonus: Type.Optional(
            Type.Number({ description: 'The bonus being applied to the ability score' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage: Type.Optional(
            Type.Array(DamageSchema, { description: 'Damage dealt by the breath attack, if any.' }),
          ),
          dc: Type.Optional(DCSchema),
          name: Type.Optional(Type.String({ description: 'Name of the breath' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage_dice: Type.Optional(
            Type.String({ description: 'Damage expressed in dice (e.g. "13d6").' }),
          ),
          damage_type: Type.Optional(APIReferenceSchema),
          notes: Type.Optional(Type.String({ description: 'Information regarding the damage.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
      ],
      { description: '`Option`\n' },
    ),
    ChoiceSchema: Type.Object(
      {
        choose: Type.Optional(
          Type.Number({ description: 'Number of items to pick from the list.' }),
        ),
        desc: Type.Optional(Type.String({ description: 'Description of the choice to be made.' })),
        from: Type.Optional(Type.Ref('OptionSetSchema')),
        type: Type.Optional(Type.String({ description: 'Type of the resources to choose from.' })),
      },
      { description: '`Choice`\n' },
    ),
    OptionSetSchema: Type.Union(
      [
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          options_array: Type.Optional(
            Type.Array(Type.Ref('OptionSchema'), {
              description: 'Array of options to choose from.',
            }),
          ),
        }),
        Type.Object({
          equipment_category: Type.Optional(APIReferenceSchema),
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          resource_list: Type.Optional(
            Type.String({ description: 'A reference (by URL) to a collection in the database.' }),
          ),
        }),
      ],
      { description: '`Option Set`\n' },
    ),
  },
  'OptionSetSchema',
  { ref: 'OptionSet' },
)

export type OptionSet = Static<typeof OptionSetSchema>

export const OptionSchema = Type.Cyclic(
  {
    OptionSetSchema: Type.Union(
      [
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          options_array: Type.Optional(
            Type.Array(Type.Ref('OptionSchema'), {
              description: 'Array of options to choose from.',
            }),
          ),
        }),
        Type.Object({
          equipment_category: Type.Optional(APIReferenceSchema),
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_set_type: Type.Optional(
            Type.String({ description: 'Type of option set; determines other attributes.' }),
          ),
          resource_list: Type.Optional(
            Type.String({ description: 'A reference (by URL) to a collection in the database.' }),
          ),
        }),
      ],
      { description: '`Option Set`\n' },
    ),
    ChoiceSchema: Type.Object(
      {
        choose: Type.Optional(
          Type.Number({ description: 'Number of items to pick from the list.' }),
        ),
        desc: Type.Optional(Type.String({ description: 'Description of the choice to be made.' })),
        from: Type.Optional(Type.Ref('OptionSetSchema')),
        type: Type.Optional(Type.String({ description: 'Type of the resources to choose from.' })),
      },
      { description: '`Choice`\n' },
    ),
    OptionSchema: Type.Union(
      [
        Type.Object({
          item: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          action_name: Type.Optional(Type.String({ description: 'The name of the action.' })),
          count: Type.Optional(
            Type.Number({
              description: 'The number of times this action can be repeated if chosen.',
            }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          type: Type.Optional(
            Type.Union(
              [
                Type.Literal('melee'),
                Type.Literal('ranged'),
                Type.Literal('ability'),
                Type.Literal('magic'),
              ],
              {
                description: 'For attack options that can be melee, ranged, abilities, or thrown.',
              },
            ),
          ),
        }),
        Type.Object({
          items: Type.Optional(Type.Array(Type.Ref('OptionSchema'))),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          choice: Type.Optional(Type.Ref('ChoiceSchema')),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
          string: Type.Optional(Type.String({ description: 'The string.' })),
        }),
        Type.Object({
          alignments: Type.Optional(
            Type.Array(APIReferenceSchema, {
              description: 'A list of alignments of those who might follow the ideal.',
            }),
          ),
          desc: Type.Optional(Type.String({ description: 'A description of the ideal.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          count: Type.Optional(Type.Number({ description: 'Count' })),
          of: Type.Optional(APIReferenceSchema),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          minimum_score: Type.Optional(
            Type.Number({ description: 'The minimum score required to satisfy the prerequisite.' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          ability_score: Type.Optional(APIReferenceSchema),
          bonus: Type.Optional(
            Type.Number({ description: 'The bonus being applied to the ability score' }),
          ),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage: Type.Optional(
            Type.Array(DamageSchema, { description: 'Damage dealt by the breath attack, if any.' }),
          ),
          dc: Type.Optional(DCSchema),
          name: Type.Optional(Type.String({ description: 'Name of the breath' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
        Type.Object({
          damage_dice: Type.Optional(
            Type.String({ description: 'Damage expressed in dice (e.g. "13d6").' }),
          ),
          damage_type: Type.Optional(APIReferenceSchema),
          notes: Type.Optional(Type.String({ description: 'Information regarding the damage.' })),
          option_type: Type.Optional(
            Type.String({ description: 'Type of option; determines other attributes.' }),
          ),
        }),
      ],
      { description: '`Option`\n' },
    ),
  },
  'OptionSchema',
  { ref: 'Option' },
)

export type Option = Static<typeof OptionSchema>

export const BackgroundSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      bonds: Type.Optional(ChoiceSchema),
      feature: Type.Optional(
        Type.Object(
          { desc: Type.Optional(Type.Array(Type.String())), name: Type.Optional(Type.String()) },
          { description: 'Special feature granted to new characters of this background.' },
        ),
      ),
      flaws: Type.Optional(ChoiceSchema),
      ideals: Type.Optional(ChoiceSchema),
      language_options: Type.Optional(ChoiceSchema),
      personality_traits: Type.Optional(
        Type.Object({}, { description: 'Choice of personality traits for this background.' }),
      ),
      starting_equipment: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting equipment for all new characters of this background.',
        }),
      ),
      starting_equipment_options: Type.Optional(ChoiceSchema),
      starting_proficiencies: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of this background.',
        }),
      ),
    }),
  ],
  { ref: 'Background', description: '`Background`\n' },
)

export type Background = Static<typeof BackgroundSchema>

export const PrerequisiteSchema = Type.Object(
  {
    ability_score: Type.Optional(APIReferenceSchema),
    minimum_score: Type.Optional(
      Type.Number({ description: 'Minimum score to meet the prerequisite.' }),
    ),
  },
  { ref: 'Prerequisite', description: '`Prerequisite`\n' },
)

export type Prerequisite = Static<typeof PrerequisiteSchema>

export const MulticlassingSchema = Type.Object(
  {
    prerequisite_options: Type.Optional(
      Type.Array(ChoiceSchema, { description: 'List of choices of prerequisites to meet for.' }),
    ),
    prerequisites: Type.Optional(
      Type.Array(PrerequisiteSchema, { description: 'List of prerequisites that must be met.' }),
    ),
    proficiencies: Type.Optional(
      Type.Array(APIReferenceSchema, {
        description: 'List of proficiencies available when multiclassing.',
      }),
    ),
    proficiency_choices: Type.Optional(
      Type.Array(ChoiceSchema, {
        description: 'List of choices of proficiencies that are given when multiclassing.',
      }),
    ),
  },
  { ref: 'Multiclassing', description: '`Multiclassing`\n' },
)

export type Multiclassing = Static<typeof MulticlassingSchema>

export const SpellcastingSchema = Type.Object(
  {
    info: Type.Optional(
      Type.Array(
        Type.Object({
          desc: Type.Optional(Type.Array(Type.String(), { description: 'Feature description.' })),
          name: Type.Optional(Type.String({ description: 'Feature name.' })),
        }),
        { description: "Descriptions of the class' ability to cast spells." },
      ),
    ),
    level: Type.Optional(
      Type.Number({
        description: 'Level at which the class can start using its spellcasting abilities.',
      }),
    ),
    spellcasting_ability: Type.Optional(APIReferenceSchema),
  },
  { ref: 'Spellcasting', description: '`Spellcasting`\n' },
)

export type Spellcasting = Static<typeof SpellcastingSchema>

export const ClassSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      class_levels: Type.Optional(
        Type.String({ description: 'URL of the level resource for the class.' }),
      ),
      hit_die: Type.Optional(
        Type.Number({ description: 'Hit die of the class. (ex: 12 == 1d12).' }),
      ),
      multi_classing: Type.Optional(MulticlassingSchema),
      proficiencies: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of starting proficiencies for all new characters of this class.',
        }),
      ),
      proficiency_choices: Type.Optional(
        Type.Array(ChoiceSchema, { description: 'List of choices of starting proficiencies.' }),
      ),
      saving_throws: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Saving throws the class is proficient in.',
        }),
      ),
      spellcasting: Type.Optional(SpellcastingSchema),
      spells: Type.Optional(
        Type.String({ description: 'URL of the spell resource list for the class.' }),
      ),
      starting_equipment: Type.Optional(
        Type.Array(
          Type.Object({
            equipment: Type.Optional(APIReferenceSchema),
            quantity: Type.Optional(Type.Number()),
          }),
          {
            description:
              'List of equipment and their quantities all players of the class start with.',
          },
        ),
      ),
      starting_equipment_options: Type.Optional(
        Type.Array(ChoiceSchema, { description: 'List of choices of starting equipment.' }),
      ),
      subclasses: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of all possible subclasses this class can specialize in.',
        }),
      ),
    }),
  ],
  { ref: 'Class', description: '`Class`\n' },
)

export type Class = Static<typeof ClassSchema>

export const ClassLevelSchema = Type.Object(
  {
    ability_score_bonuses: Type.Optional(
      Type.Number({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      }),
    ),
    class_specific: Type.Optional(
      Type.Union(
        [
          Type.Object(
            {
              brutal_critical_dice: Type.Optional(Type.Number()),
              rage_count: Type.Optional(Type.Number()),
              rage_damage_bonus: Type.Optional(Type.Number()),
            },
            { description: 'Barbarian Class Specific Features' },
          ),
          Type.Object(
            {
              bardic_inspiration_dice: Type.Optional(Type.Number()),
              magical_secrets_max_5: Type.Optional(Type.Number()),
              magical_secrets_max_7: Type.Optional(Type.Number()),
              magical_secrets_max_9: Type.Optional(Type.Number()),
              song_of_rest_die: Type.Optional(Type.Number()),
            },
            { description: 'Bard Class Specific Features' },
          ),
          Type.Object(
            {
              channel_divinity_charges: Type.Optional(Type.Number()),
              destroy_undead_cr: Type.Optional(Type.Number()),
            },
            { description: 'Cleric Class Specific Features' },
          ),
          Type.Object(
            {
              wild_shape_fly: Type.Optional(Type.Boolean()),
              wild_shape_max_cr: Type.Optional(Type.Number()),
              wild_shape_swim: Type.Optional(Type.Boolean()),
            },
            { description: 'Druid Class Specific Features' },
          ),
          Type.Object(
            {
              action_surges: Type.Optional(Type.Number()),
              extra_attacks: Type.Optional(Type.Number()),
              indomitable_uses: Type.Optional(Type.Number()),
            },
            { description: 'Fighter Class Specific Features' },
          ),
          Type.Object(
            {
              ki_points: Type.Optional(Type.Number()),
              martial_arts: Type.Optional(
                Type.Object({
                  dice_count: Type.Optional(Type.Number()),
                  dice_value: Type.Optional(Type.Number()),
                }),
              ),
              unarmored_movement: Type.Optional(Type.Number()),
            },
            { description: 'Monk Class Specific Features' },
          ),
          Type.Object(
            { aura_range: Type.Optional(Type.Number()) },
            { description: 'Paladin Class Specific Features' },
          ),
          Type.Object(
            {
              favored_enemies: Type.Optional(Type.Number()),
              favored_terrain: Type.Optional(Type.Number()),
            },
            { description: 'Bard Ranger Specific Features' },
          ),
          Type.Object(
            {
              sneak_attack: Type.Optional(
                Type.Object({
                  dice_count: Type.Optional(Type.Number()),
                  dice_value: Type.Optional(Type.Number()),
                }),
              ),
            },
            { description: 'Bard Rogue Specific Features' },
          ),
          Type.Object(
            {
              creating_spell_slots: Type.Optional(
                Type.Array(
                  Type.Object({
                    sorcery_point_cost: Type.Optional(Type.Number()),
                    spell_slot_level: Type.Optional(Type.Number()),
                  }),
                ),
              ),
              metamagic_known: Type.Optional(Type.Number()),
              sorcery_points: Type.Optional(Type.Number()),
            },
            { description: 'Bard Sorcerer Specific Features' },
          ),
          Type.Object(
            {
              invocations_known: Type.Optional(Type.Number()),
              mystic_arcanum_level_6: Type.Optional(Type.Number()),
              mystic_arcanum_level_7: Type.Optional(Type.Number()),
              mystic_arcanum_level_8: Type.Optional(Type.Number()),
              mystic_arcanum_level_9: Type.Optional(Type.Number()),
            },
            { description: 'Bard Warlock Specific Features' },
          ),
          Type.Object(
            { arcane_recover_levels: Type.Optional(Type.Number()) },
            { description: 'Wizard Class Specific Features' },
          ),
        ],
        {
          description:
            'Class specific information such as dice values for bard songs and number of warlock invocations.',
        },
      ),
    ),
    features: Type.Optional(
      Type.Array(APIReferenceSchema, {
        description: 'Features automatically gained at this level.',
      }),
    ),
    index: Type.Optional(Type.String({ description: 'Resource index for shorthand searching.' })),
    level: Type.Optional(
      Type.Number({ description: 'The number value for the current level object.' }),
    ),
    prof_bonus: Type.Optional(
      Type.Number({ description: 'Proficiency bonus for this class at the specified level.' }),
    ),
    spellcasting: Type.Optional(
      Type.Object(
        {
          cantrips_known: Type.Optional(Type.Number()),
          spell_slots_level_1: Type.Optional(Type.Number()),
          spell_slots_level_2: Type.Optional(Type.Number()),
          spell_slots_level_3: Type.Optional(Type.Number()),
          spell_slots_level_4: Type.Optional(Type.Number()),
          spell_slots_level_5: Type.Optional(Type.Number()),
          spell_slots_level_6: Type.Optional(Type.Number()),
          spell_slots_level_7: Type.Optional(Type.Number()),
          spell_slots_level_8: Type.Optional(Type.Number()),
          spell_slots_level_9: Type.Optional(Type.Number()),
          spells_known: Type.Optional(Type.Number()),
        },
        { description: 'Summary of spells known at this level.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'URL of the referenced resource.' })),
  },
  { ref: 'ClassLevel', description: '`ClassLevel`\n' },
)

export type ClassLevel = Static<typeof ClassLevelSchema>

export const ConditionSchema = Type.Intersect([APIReferenceSchema, ResourceDescriptionSchema], {
  ref: 'Condition',
  description: '`Condition`\n',
})

export type Condition = Static<typeof ConditionSchema>

export const DamageAtCharacterLevelSchema = Type.Object(
  {
    damage_at_character_level: Type.Optional(Type.Any()),
    damage_type: Type.Optional(APIReferenceSchema),
  },
  { ref: 'DamageAtCharacterLevel', description: "'Spell Damage'\n" },
)

export type DamageAtCharacterLevel = Static<typeof DamageAtCharacterLevelSchema>

export const DamageAtSlotLevelSchema = Type.Object(
  {
    damage_at_slot_level: Type.Optional(Type.Any()),
    damage_type: Type.Optional(APIReferenceSchema),
  },
  { ref: 'DamageAtSlotLevel', description: "'Spell Damage'\n" },
)

export type DamageAtSlotLevel = Static<typeof DamageAtSlotLevelSchema>

export const DamageTypeSchema = Type.Intersect([APIReferenceSchema, ResourceDescriptionSchema], {
  ref: 'DamageType',
  description: '`DamageType`\n',
})

export type DamageType = Static<typeof DamageTypeSchema>

export const WeaponSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      category_range: Type.Optional(
        Type.String({ description: 'A combination of weapon_category and weapon_range.' }),
      ),
      cost: Type.Optional(CostSchema),
      damage: Type.Optional(DamageSchema),
      equipment_category: Type.Optional(APIReferenceSchema),
      properties: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'A list of the properties this weapon has.',
        }),
      ),
      range: Type.Optional(
        Type.Object({
          long: Type.Optional(Type.Number({ description: "The weapon's long range in feet." })),
          normal: Type.Optional(Type.Number({ description: "The weapon's normal range in feet." })),
        }),
      ),
      two_handed_damage: Type.Optional(DamageSchema),
      weapon_category: Type.Optional(
        Type.String({ description: 'The category of weapon this falls into.' }),
      ),
      weapon_range: Type.Optional(
        Type.String({ description: 'Whether this is a Melee or Ranged weapon.' }),
      ),
      weight: Type.Optional(Type.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { ref: 'Weapon', description: '`Weapon`\n' },
)

export type Weapon = Static<typeof WeaponSchema>

export const GearSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      cost: Type.Optional(CostSchema),
      equipment_category: Type.Optional(APIReferenceSchema),
      gear_category: Type.Optional(APIReferenceSchema),
      weight: Type.Optional(Type.Number({ description: 'How much the equipment weighs.' })),
    }),
  ],
  { ref: 'Gear', description: '`Gear`\n' },
)

export type Gear = Static<typeof GearSchema>

export const EquipmentPackSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      contents: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'The list of adventuring gear in the pack.',
        }),
      ),
      cost: Type.Optional(CostSchema),
      equipment_category: Type.Optional(APIReferenceSchema),
      gear_category: Type.Optional(APIReferenceSchema),
    }),
  ],
  { ref: 'EquipmentPack', description: '`EquipmentPack`\n' },
)

export type EquipmentPack = Static<typeof EquipmentPackSchema>

export const EquipmentSchema = Type.Union(
  [WeaponSchema, ArmorSchema, GearSchema, EquipmentPackSchema],
  { ref: 'Equipment', description: '`Equipment`\n' },
)

export type Equipment = Static<typeof EquipmentSchema>

export const EquipmentCategorySchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      equipment: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'A list of the equipment that falls into this category.',
        }),
      ),
    }),
  ],
  { ref: 'EquipmentCategory', description: '`EquipmentCategory`\n' },
)

export type EquipmentCategory = Static<typeof EquipmentCategorySchema>

export const FeatSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      prerequisites: Type.Optional(
        Type.Array(PrerequisiteSchema, {
          description: 'An object of APIReferences to ability scores and minimum scores.',
        }),
      ),
    }),
  ],
  { ref: 'Feat', description: '`Feat`\n' },
)

export type Feat = Static<typeof FeatSchema>

export const FeatureSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      class: Type.Optional(APIReferenceSchema),
      feature_specific: Type.Optional(
        Type.Any({ description: 'Information specific to this feature.' }),
      ),
      level: Type.Optional(Type.Number({ description: 'The level this feature is gained.' })),
      parent: Type.Optional(APIReferenceSchema),
      prerequisites: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Object({
              level: Type.Optional(Type.Number()),
              type: Type.Optional(Type.String()),
            }),
            Type.Object({
              feature: Type.Optional(Type.String()),
              type: Type.Optional(Type.String()),
            }),
            Type.Object({
              spell: Type.Optional(Type.String()),
              type: Type.Optional(Type.String()),
            }),
          ]),
          {
            description: 'The prerequisites for this feature.',
            examples: [
              [
                { level: 3, type: 'level' },
                { feature: 'martial-archetype', type: 'feature' },
                { spell: 'shield', type: 'spell' },
              ],
            ],
          },
        ),
      ),
      subclass: Type.Optional(APIReferenceSchema),
    }),
  ],
  { ref: 'Feature', description: '`Feature`\n' },
)

export type Feature = Static<typeof FeatureSchema>

export const LanguageSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      desc: Type.Optional(Type.String({ description: 'Brief description of the language.' })),
      script: Type.Optional(
        Type.String({ description: 'Script used for writing in the language.' }),
      ),
      type: Type.Optional(Type.Union([Type.Literal('Standard'), Type.Literal('Exotic')])),
      typical_speakers: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of races that tend to speak the language.',
        }),
      ),
    }),
  ],
  { ref: 'Language', description: '`Language`\n' },
)

export type Language = Static<typeof LanguageSchema>

export const MagicItemSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      equipment_category: Type.Optional(APIReferenceSchema),
      rarity: Type.Optional(
        Type.Object({
          name: Type.Optional(
            Type.Union(
              [
                Type.Literal('Varies'),
                Type.Literal('Common'),
                Type.Literal('Uncommon'),
                Type.Literal('Rare'),
                Type.Literal('Very Rare'),
                Type.Literal('Legendary'),
                Type.Literal('Artifact'),
              ],
              { description: 'The rarity of the item.' },
            ),
          ),
        }),
      ),
      variant: Type.Optional(Type.Boolean({ description: 'Whether this is a variant or not' })),
      variants: Type.Optional(Type.Array(APIReferenceSchema)),
    }),
  ],
  { ref: 'MagicItem', description: '`MagicItem`\n' },
)

export type MagicItem = Static<typeof MagicItemSchema>

export const MagicSchoolSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      desc: Type.Optional(Type.String({ description: 'Brief description of the resource.' })),
    }),
  ],
  { ref: 'MagicSchool', description: '`MagicSchool`\n' },
)

export type MagicSchool = Static<typeof MagicSchoolSchema>

export const MonsterSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      charisma: Type.Optional(
        Type.Number({ description: "A monster's ability to charm or intimidate a player." }),
      ),
      constitution: Type.Optional(Type.Number({ description: 'How sturdy a monster is."' })),
      dexterity: Type.Optional(
        Type.Number({ description: "The monster's ability for swift movement or stealth" }),
      ),
      intelligence: Type.Optional(
        Type.Number({ description: "The monster's ability to outsmart a player." }),
      ),
      strength: Type.Optional(Type.Number({ description: 'How hard a monster can hit a player.' })),
      wisdom: Type.Optional(
        Type.Number({ description: "A monster's ability to ascertain the player's plan." }),
      ),
    }),
    Type.Object({
      actions: Type.Optional(
        Type.Array(
          Type.Object(
            {
              action_options: Type.Optional(ChoiceSchema),
              actions: Type.Optional(
                Type.Array(
                  Type.Object({
                    action_name: Type.Optional(Type.String()),
                    count: Type.Optional(Type.Number()),
                    type: Type.Optional(
                      Type.Union([
                        Type.Literal('melee'),
                        Type.Literal('ranged'),
                        Type.Literal('ability'),
                        Type.Literal('magic'),
                      ]),
                    ),
                  }),
                ),
              ),
              attack_bonus: Type.Optional(Type.Number()),
              attacks: Type.Optional(
                Type.Array(
                  Type.Object({
                    damage: Type.Optional(
                      Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
                    ),
                    dc: Type.Optional(DCSchema),
                    name: Type.Optional(Type.String()),
                  }),
                ),
              ),
              damage: Type.Optional(
                Type.Array(
                  Type.Object(
                    {
                      damage_dice: Type.Optional(
                        Type.String({ pattern: '^\\d+d\\d+(\\+\\d+)?$', examples: ['2d6+5'] }),
                      ),
                      damage_type: Type.Optional(APIReferenceSchema),
                    },
                    { description: 'Damage type and dice associated with a particular attack.' },
                  ),
                ),
              ),
              dc: Type.Optional(DCSchema),
              desc: Type.Optional(Type.String()),
              multiattack_type: Type.Optional(Type.String()),
              name: Type.Optional(Type.String()),
              options: Type.Optional(ChoiceSchema),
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
      alignments: Type.Optional(
        Type.Union(
          [
            Type.Literal('chaotic neutral'),
            Type.Literal('chaotic evil'),
            Type.Literal('chaotic good'),
            Type.Literal('lawful neutral'),
            Type.Literal('lawful evil'),
            Type.Literal('lawful good'),
            Type.Literal('neutral'),
            Type.Literal('neutral evil'),
            Type.Literal('neutral good'),
            Type.Literal('any alignment'),
            Type.Literal('unaligned'),
          ],
          { description: "A creature's general moral and personal attitudes." },
        ),
      ),
      armor_class: Type.Optional(
        Type.Array(
          Type.Union(
            [
              Type.Object({
                desc: Type.Optional(Type.String()),
                type: Type.Optional(Type.Literal('dex')),
                value: Type.Optional(Type.Number()),
              }),
              Type.Object({
                desc: Type.Optional(Type.String()),
                type: Type.Optional(Type.Literal('natural')),
                value: Type.Optional(Type.Number()),
              }),
              Type.Object({
                armor: Type.Optional(Type.Array(APIReferenceSchema)),
                desc: Type.Optional(Type.String()),
                type: Type.Optional(Type.Literal('armor')),
                value: Type.Optional(Type.Number()),
              }),
              Type.Object({
                desc: Type.Optional(Type.String()),
                spell: Type.Optional(APIReferenceSchema),
                type: Type.Optional(Type.Literal('spell')),
                value: Type.Optional(Type.Number()),
              }),
              Type.Object({
                condition: Type.Optional(APIReferenceSchema),
                desc: Type.Optional(Type.String()),
                type: Type.Optional(Type.Literal('condition')),
                value: Type.Optional(Type.Number()),
              }),
            ],
            { description: 'The armor class of a monster.' },
          ),
          { description: 'The difficulty for a player to successfully deal damage to a monster.' },
        ),
      ),
      challenge_rating: Type.Optional(
        Type.Number({
          minimum: 0,
          maximum: 21,
          description:
            "A monster's challenge rating is a guideline number that says when a monster becomes an appropriate challenge against the party's average level. For example. A group of 4 players with an average level of 4 would have an appropriate combat challenge against a monster with a challenge rating of 4 but a monster with a challenge rating of 8 against the same group of players would pose a significant threat.",
        }),
      ),
      condition_immunities: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'A list of conditions that a monster is immune to.',
        }),
      ),
      damage_immunities: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A list of damage types that a monster will take double damage from.',
        }),
      ),
      damage_resistances: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A list of damage types that a monster will take half damage from.',
        }),
      ),
      damage_vulnerabilities: Type.Optional(
        Type.Array(Type.String(), {
          description: 'A list of damage types that a monster will take double damage from.',
        }),
      ),
      forms: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description:
            'List of other related monster entries that are of the same form. Only applicable to Lycanthropes that have multiple forms.',
        }),
      ),
      hit_dice: Type.Optional(
        Type.String({
          description:
            'The hit die of a monster can be used to make a version of the same monster whose hit points are determined by the roll of the die. For example: A monster with 2d6 would have its hit points determine by rolling a 6 sided die twice.',
        }),
      ),
      hit_points: Type.Optional(
        Type.Number({
          description:
            'The hit points of a monster determine how much damage it is able to take before it can be defeated.',
        }),
      ),
      hit_points_roll: Type.Optional(
        Type.String({
          description:
            "The roll for determining a monster's hit points, which consists of the hit dice (e.g. 18d10) and the modifier determined by its Constitution (e.g. +36). For example, 18d10+36",
        }),
      ),
      image: Type.Optional(Type.String({ description: 'The image url of the monster.' })),
      languages: Type.Optional(
        Type.String({ description: 'The languages a monster is able to speak.' }),
      ),
      legendary_actions: Type.Optional(
        Type.Array(Type.Unknown(), {
          description:
            'A list of legendary actions that are available to the monster to take during combat.',
        }),
      ),
      proficiencies: Type.Optional(
        Type.Array(
          Type.Object({
            proficiency: Type.Optional(APIReferenceSchema),
            value: Type.Optional(Type.Number()),
          }),
          { description: 'A list of proficiencies of a monster.' },
        ),
      ),
      reactions: Type.Optional(
        Type.Array(Type.Unknown(), {
          description:
            'A list of reactions that is available to the monster to take during combat.',
        }),
      ),
      senses: Type.Optional(
        Type.Object({
          blindsight: Type.Optional(
            Type.String({
              description:
                'A monster with blindsight can perceive its surroundings without relying on sight, within a specific radius.',
            }),
          ),
          darkvision: Type.Optional(
            Type.String({
              description:
                'A monster with darkvision can see in the dark within a specific radius.',
            }),
          ),
          passive_perception: Type.Optional(
            Type.Number({ description: "The monster's passive perception (wisdom) score." }),
          ),
          tremorsense: Type.Optional(
            Type.String({
              description:
                'A monster with tremorsense can detect and pinpoint the origin of vibrations within a specific radius, provided that the monster and the source of the vibrations are in contact with the same ground or substance.',
            }),
          ),
          truesight: Type.Optional(
            Type.String({
              description:
                'A monster with truesight can, out to a specific range, see in normal and magical darkness, see invisible creatures and objects, automatically detect visual illusions and succeed on saving throws against them, and perceive the original form of a shapechanger or a creature that is transformed by magic. Furthermore, the monster can see into the Ethereal Plane within the same range.',
            }),
          ),
        }),
      ),
      size: Type.Optional(
        Type.Union(
          [
            Type.Literal('Tiny'),
            Type.Literal('Small'),
            Type.Literal('Medium'),
            Type.Literal('Large'),
            Type.Literal('Huge'),
            Type.Literal('Gargantuan'),
          ],
          { description: 'The size of the monster ranging from Tiny to Gargantuan."' },
        ),
      ),
      special_abilities: Type.Optional(
        Type.Array(
          Type.Object({
            attack_bonus: Type.Optional(Type.Number()),
            damage: Type.Optional(
              Type.Array(
                Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesActionsItemsPropertiesDamageItems,
              ),
            ),
            dc: Type.Optional(DCSchema),
            desc: Type.Optional(Type.String()),
            name: Type.Optional(Type.String()),
            spellcasting: Type.Optional(
              Type.Object({
                ability: Type.Optional(APIReferenceSchema),
                components_required: Type.Optional(Type.Array(Type.String())),
                dc: Type.Optional(Type.Number()),
                modifier: Type.Optional(Type.Number()),
                school: Type.Optional(Type.String()),
                slots: Type.Optional(Type.Record(Type.String(), Type.Number())),
                spells: Type.Optional(
                  Type.Array(
                    Type.Object({
                      level: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      url: Type.Optional(Type.String()),
                      usage: Type.Optional(
                        Paths1api1monsters1IndexGetResponses200ContentApplication1jsonSchemaAllOf3PropertiesSpecialAbilitiesItemsPropertiesUsage,
                      ),
                    }),
                  ),
                ),
              }),
            ),
            usage: Type.Optional(
              Type.Object({
                rest_types: Type.Optional(Type.Array(Type.String())),
                times: Type.Optional(Type.Number()),
                type: Type.Optional(
                  Type.Union([
                    Type.Literal('at will'),
                    Type.Literal('per day'),
                    Type.Literal('recharge after rest'),
                    Type.Literal('recharge on roll'),
                  ]),
                ),
              }),
            ),
          }),
          { description: "A list of the monster's special abilities." },
        ),
      ),
      speed: Type.Optional(
        Type.Object(
          {
            burrow: Type.Optional(
              Type.String({
                description:
                  'A monster that has a burrowing speed can use that speed to move through sand, earth, mud, or ice. A monster can’t burrow through solid rock unless it has a special trait that allows it to do so.',
              }),
            ),
            climb: Type.Optional(
              Type.String({
                description:
                  'A monster that has a climbing speed can use all or part of its movement to move on vertical surfaces. The monster doesn’t need to spend extra movement to climb.',
              }),
            ),
            fly: Type.Optional(
              Type.String({
                description:
                  'A monster that has a flying speed can use all or part of its movement to fly.',
              }),
            ),
            swim: Type.Optional(
              Type.String({
                description:
                  'A monster that has a swimming speed doesn’t need to spend extra movement to swim.',
              }),
            ),
            walk: Type.Optional(
              Type.String({
                description:
                  'All creatures have a walking speed, simply called the monster’s speed. Creatures that have no form of ground-based locomotion have a walking speed of 0 feet.',
              }),
            ),
          },
          { description: 'Speed for a monster determines how fast it can move per turn.' },
        ),
      ),
      subtype: Type.Optional(
        Type.String({
          description: 'The sub-category of a monster used for classification of monsters."',
        }),
      ),
      type: Type.Optional(Type.String({ description: 'The type of monster.' })),
      xp: Type.Optional(
        Type.Number({
          description:
            'The number of experience points (XP) a monster is worth is based on its challenge rating.',
        }),
      ),
    }),
  ],
  { ref: 'Monster', description: '`Monster`\n' },
)

export type Monster = Static<typeof MonsterSchema>

export const ProficiencySchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      classes: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Classes that start with this proficiency.',
        }),
      ),
      races: Type.Optional(
        Type.Array(APIReferenceSchema, { description: 'Races that start with this proficiency.' }),
      ),
      reference: Type.Optional(APIReferenceSchema),
      type: Type.Optional(Type.String({ description: 'The general category of the proficiency.' })),
    }),
  ],
  { ref: 'Proficiency', description: '`Proficiency`\n' },
)

export type Proficiency = Static<typeof ProficiencySchema>

export const RaceSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      ability_bonuses: Type.Optional(
        Type.Array(AbilityBonusSchema, { description: 'Racial bonuses to ability scores.' }),
      ),
      age: Type.Optional(
        Type.String({ description: 'Flavor description of possible ages for this race.' }),
      ),
      alignment: Type.Optional(
        Type.String({ description: 'Flavor description of likely alignments this race takes.' }),
      ),
      language_desc: Type.Optional(
        Type.String({ description: 'Flavor description of the languages this race knows.' }),
      ),
      languages: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting languages for all new characters of this race.',
        }),
      ),
      size: Type.Optional(Type.String({ description: 'Size class of this race.' })),
      size_description: Type.Optional(
        Type.String({ description: 'Flavor description of height and weight for this race.' }),
      ),
      speed: Type.Optional(
        Type.Number({ description: 'Base move speed for this race (in feet per round).' }),
      ),
      starting_proficiencies: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of this race.',
        }),
      ),
      starting_proficiency_options: Type.Optional(ChoiceSchema),
      subraces: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'All possible subraces that this race includes.',
        }),
      ),
      traits: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Racial traits that provide benefits to its members.',
        }),
      ),
    }),
  ],
  { ref: 'Race', description: '`Race`\n' },
)

export type Race = Static<typeof RaceSchema>

export const RuleSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      desc: Type.Optional(Type.String({ description: 'Description of the rule.' })),
      subsections: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of sections for each subheading underneath the rule in the SRD.',
        }),
      ),
    }),
  ],
  { ref: 'Rule', description: '`Rule`\n' },
)

export type Rule = Static<typeof RuleSchema>

export const RuleSectionSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({ desc: Type.Optional(Type.String({ description: 'Description of the rule.' })) }),
  ],
  { ref: 'RuleSection', description: '`RuleSection`\n' },
)

export type RuleSection = Static<typeof RuleSectionSchema>

export const SkillSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({ ability_score: Type.Optional(APIReferenceSchema) }),
  ],
  { ref: 'Skill', description: '`Skill`\n' },
)

export type Skill = Static<typeof SkillSchema>

export const SpellSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      area_of_effect: Type.Optional(AreaOfEffectSchema),
      attack_type: Type.Optional(Type.String({ description: 'Attack type of the spell.' })),
      casting_time: Type.Optional(
        Type.String({ description: 'How long it takes for the spell to activate.' }),
      ),
      classes: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of classes that are able to learn the spell.',
        }),
      ),
      components: Type.Optional(
        Type.Array(Type.Union([Type.Literal('V'), Type.Literal('S'), Type.Literal('M')]), {
          description:
            'List of shorthand for required components of the spell.\nV: verbal\nS: somatic\nM: material\n',
        }),
      ),
      concentration: Type.Optional(
        Type.Boolean({ description: 'Determines if a spell needs concentration to persist.' }),
      ),
      damage: Type.Optional(Type.Union([DamageAtCharacterLevelSchema, DamageAtSlotLevelSchema])),
      duration: Type.Optional(Type.String({ description: 'How long the spell effect lasts.' })),
      higher_level: Type.Optional(
        Type.Array(Type.String(), {
          description: 'List of descriptions for casting the spell at higher levels.',
        }),
      ),
      level: Type.Optional(Type.Number({ description: 'Level of the spell.' })),
      material: Type.Optional(
        Type.String({ description: 'Material component for the spell to be cast.' }),
      ),
      range: Type.Optional(
        Type.String({ description: 'Range of the spell, usually expressed in feet.' }),
      ),
      ritual: Type.Optional(
        Type.Boolean({
          description: 'Determines if a spell can be cast in a 10-min(in-game) ritual.',
        }),
      ),
      school: Type.Optional(APIReferenceSchema),
      subclasses: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of subclasses that have access to the spell.',
        }),
      ),
    }),
  ],
  { ref: 'Spell', description: '`Spell`\n' },
)

export type Spell = Static<typeof SpellSchema>

export const SpellPrerequisiteSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({ type: Type.Optional(Type.String({ description: 'The type of prerequisite.' })) }),
  ],
  { ref: 'SpellPrerequisite', description: '`SpellPrerequisite`\n' },
)

export type SpellPrerequisite = Static<typeof SpellPrerequisiteSchema>

export const SubclassSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      class: Type.Optional(APIReferenceSchema),
      spells: Type.Optional(
        Type.Array(
          Type.Object({
            prerequisites: Type.Optional(Type.Array(SpellPrerequisiteSchema)),
            spell: Type.Optional(APIReferenceSchema),
          }),
        ),
      ),
      subclass_flavor: Type.Optional(
        Type.String({
          description: 'Lore-friendly flavor text for a classes respective subclass.',
        }),
      ),
      subclass_levels: Type.Optional(
        Type.String({ description: 'Resource url that shows the subclass level progression.' }),
      ),
    }),
  ],
  { ref: 'Subclass', description: '`Subclass`\n' },
)

export type Subclass = Static<typeof SubclassSchema>

export const SubclassLevelSchema = Type.Object(
  {
    ability_score_bonuses: Type.Optional(
      Type.Number({
        description: 'Total number of ability score bonuses gained, added from previous levels.',
      }),
    ),
    classspecific: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'Class specific information such as dice values for bard songs and number of warlock invocations.',
      }),
    ),
    features: Type.Optional(
      Type.Array(APIReferenceSchema, { description: 'List of features gained at this level.' }),
    ),
    index: Type.Optional(Type.String({ description: 'Resource index for shorthand searching.' })),
    level: Type.Optional(
      Type.Number({ description: 'Number value for the current level object.' }),
    ),
    prof_bonus: Type.Optional(
      Type.Number({ description: 'Proficiency bonus for this class at the specified level.' }),
    ),
    spellcasting: Type.Optional(
      Type.Object(
        {
          cantrips_known: Type.Optional(Type.Number()),
          spell_slots_level_1: Type.Optional(Type.Number()),
          spell_slots_level_2: Type.Optional(Type.Number()),
          spell_slots_level_3: Type.Optional(Type.Number()),
          spell_slots_level_4: Type.Optional(Type.Number()),
          spell_slots_level_5: Type.Optional(Type.Number()),
          spell_slots_level_6: Type.Optional(Type.Number()),
          spell_slots_level_7: Type.Optional(Type.Number()),
          spell_slots_level_8: Type.Optional(Type.Number()),
          spell_slots_level_9: Type.Optional(Type.Number()),
          spells_known: Type.Optional(Type.Number()),
        },
        { description: 'Summary of spells known at this level.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'URL of the referenced resource.' })),
  },
  { ref: 'SubclassLevel', description: '`SubclassLevel`\n' },
)

export type SubclassLevel = Static<typeof SubclassLevelSchema>

export const SubclassLevelResourceSchema = Type.Object(
  {
    class: Type.Optional(APIReferenceSchema),
    features: Type.Optional(Type.Array(APIReferenceSchema)),
    index: Type.Optional(Type.String()),
    level: Type.Optional(Type.Number()),
    subclass: Type.Optional(APIReferenceSchema),
    url: Type.Optional(Type.String()),
  },
  { ref: 'SubclassLevelResource' },
)

export type SubclassLevelResource = Static<typeof SubclassLevelResourceSchema>

export const SubraceSchema = Type.Intersect(
  [
    APIReferenceSchema,
    Type.Object({
      ability_bonuses: Type.Optional(
        Type.Array(AbilityBonusSchema, {
          description: 'Additional ability bonuses for the subrace.',
        }),
      ),
      desc: Type.Optional(Type.String({ description: 'Description of the subrace.' })),
      language_options: Type.Optional(ChoiceSchema),
      languages: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting languages for all new characters of the subrace.',
        }),
      ),
      race: Type.Optional(APIReferenceSchema),
      racial_traits: Type.Optional(
        Type.Array(APIReferenceSchema, { description: 'List of traits that for the subrace.' }),
      ),
      starting_proficiencies: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'Starting proficiencies for all new characters of the subrace.',
        }),
      ),
    }),
  ],
  { ref: 'Subrace', description: '`Subrace`\n' },
)

export type Subrace = Static<typeof SubraceSchema>

export const TraitSchema = Type.Intersect(
  [
    APIReferenceSchema,
    ResourceDescriptionSchema,
    Type.Object({
      language_options: Type.Optional(ChoiceSchema),
      proficiencies: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of `Proficiencies` this trait grants.',
        }),
      ),
      proficiency_choices: Type.Optional(ChoiceSchema),
      races: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of `Races` that have access to the trait.',
        }),
      ),
      subraces: Type.Optional(
        Type.Array(APIReferenceSchema, {
          description: 'List of `Subraces` that have access to the trait.',
        }),
      ),
      trait_specific: Type.Optional(
        Type.Union(
          [
            ChoiceSchema,
            ChoiceSchema,
            Type.Object({
              'breath-weapon': Type.Optional(
                Type.Object(
                  {
                    area_of_effect: Type.Optional(AreaOfEffectSchema),
                    damage: Type.Optional(
                      Type.Object({
                        damage_at_character_level: Type.Optional(
                          Type.Record(Type.String(), Type.String()),
                        ),
                        damage_type: Type.Optional(APIReferenceSchema),
                      }),
                    ),
                    dc: Type.Optional(DCSchema),
                    desc: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    usage: Type.Optional(
                      Type.Object(
                        { times: Type.Optional(Type.Number()), type: Type.Optional(Type.String()) },
                        { description: 'Description of the usage constraints of this action.' },
                      ),
                    ),
                  },
                  { description: 'The breath weapon action associated with a draconic ancestry.' },
                ),
              ),
              'damage-type': Type.Optional(APIReferenceSchema),
            }),
          ],
          { description: 'Information specific to this trait' },
        ),
      ),
    }),
  ],
  { ref: 'Trait', description: '`Trait`\n' },
)

export type Trait = Static<typeof TraitSchema>

export const WeaponPropertySchema = Type.Intersect(
  [APIReferenceSchema, ResourceDescriptionSchema],
  { ref: 'WeaponProperty', description: 'WeaponProperty' },
)

export type WeaponProperty = Static<typeof WeaponPropertySchema>

export const ErrorResponseSchema = Type.Object({ error: Type.String() }, { ref: 'error-response' })

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const AbilityScoreIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('cha'),
        Type.Literal('con'),
        Type.Literal('dex'),
        Type.Literal('int'),
        Type.Literal('str'),
        Type.Literal('wis'),
      ],
      { examples: ['cha'] },
    ),
  ),
)
export const AlignmentIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('chaotic-neutral'),
        Type.Literal('chaotic-evil'),
        Type.Literal('chaotic-good'),
        Type.Literal('lawful-neutral'),
        Type.Literal('lawful-evil'),
        Type.Literal('lawful-good'),
        Type.Literal('neutral'),
        Type.Literal('neutral-evil'),
        Type.Literal('neutral-good'),
      ],
      { examples: ['chaotic-neutral'] },
    ),
  ),
)
export const BackgroundIndexParamsSchema = resolver(
  toStandardSchemaV1(Type.Literal('acolyte', { examples: ['acolyte'] })),
)
export const BaseEndpointIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('ability-scores'),
        Type.Literal('alignments'),
        Type.Literal('backgrounds'),
        Type.Literal('classes'),
        Type.Literal('conditions'),
        Type.Literal('damage-types'),
        Type.Literal('equipment'),
        Type.Literal('equipment-categories'),
        Type.Literal('feats'),
        Type.Literal('features'),
        Type.Literal('languages'),
        Type.Literal('magic-items'),
        Type.Literal('magic-schools'),
        Type.Literal('monsters'),
        Type.Literal('proficiencies'),
        Type.Literal('races'),
        Type.Literal('rule-sections'),
        Type.Literal('rules'),
        Type.Literal('skills'),
        Type.Literal('spells'),
        Type.Literal('subclasses'),
        Type.Literal('subraces'),
        Type.Literal('traits'),
        Type.Literal('weapon-properties'),
      ],
      { examples: ['ability-scores'] },
    ),
  ),
)
export const ChallengeRatingFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
          (value) => Number.isFinite(Number(value)),
          () => 'must be a finite number',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const ClassIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('barbarian'),
        Type.Literal('bard'),
        Type.Literal('cleric'),
        Type.Literal('druid'),
        Type.Literal('fighter'),
        Type.Literal('monk'),
        Type.Literal('paladin'),
        Type.Literal('ranger'),
        Type.Literal('rogue'),
        Type.Literal('sorcerer'),
        Type.Literal('warlock'),
        Type.Literal('wizard'),
      ],
      { examples: ['paladin'] },
    ),
  ),
)
export const ClassLevelParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 20,
        () => 'must be <= 20',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ConditionIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('blinded'),
        Type.Literal('charmed'),
        Type.Literal('deafened'),
        Type.Literal('exhaustion'),
        Type.Literal('frightened'),
        Type.Literal('grappled'),
        Type.Literal('incapacitated'),
        Type.Literal('invisible'),
        Type.Literal('paralyzed'),
        Type.Literal('petrified'),
        Type.Literal('poisoned'),
        Type.Literal('prone'),
        Type.Literal('restrained'),
        Type.Literal('stunned'),
        Type.Literal('unconscious'),
      ],
      { examples: ['blinded'] },
    ),
  ),
)
export const DamageTypeIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('acid'),
        Type.Literal('bludgeoning'),
        Type.Literal('cold'),
        Type.Literal('fire'),
        Type.Literal('force'),
        Type.Literal('lightning'),
        Type.Literal('necrotic'),
        Type.Literal('piercing'),
        Type.Literal('poison'),
        Type.Literal('psychic'),
        Type.Literal('radiant'),
        Type.Literal('slashing'),
        Type.Literal('thunder'),
      ],
      { examples: ['acid'] },
    ),
  ),
)
export const EquipmentIndexParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['club'] })),
)
export const FeatureIndexParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LanguageIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('abyssal'),
        Type.Literal('celestial'),
        Type.Literal('common'),
        Type.Literal('deep-speech'),
        Type.Literal('draconic'),
        Type.Literal('dwarvish'),
        Type.Literal('elvish'),
        Type.Literal('giant'),
        Type.Literal('gnomish'),
        Type.Literal('goblin'),
        Type.Literal('halfling'),
        Type.Literal('infernal'),
        Type.Literal('orc'),
        Type.Literal('primordial'),
        Type.Literal('sylvan'),
        Type.Literal('undercommon'),
      ],
      { examples: ['abyssal'] },
    ),
  ),
)
export const LevelFilterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const LevelsSubclassFilterParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MagicSchoolIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('abjuration'),
        Type.Literal('conjuration'),
        Type.Literal('divination'),
        Type.Literal('enchantment'),
        Type.Literal('evocation'),
        Type.Literal('illusion'),
        Type.Literal('necromancy'),
        Type.Literal('transmutation'),
      ],
      { examples: ['abjuration'] },
    ),
  ),
)
export const MonsterIndexParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['aboleth'] })),
)
export const ProficiencyIndexParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['medium-armor'] })),
)
export const RaceIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('dragonborn'),
        Type.Literal('dwarf'),
        Type.Literal('elf'),
        Type.Literal('gnome'),
        Type.Literal('half-elf'),
        Type.Literal('half-orc'),
        Type.Literal('halfling'),
        Type.Literal('human'),
        Type.Literal('tiefling'),
      ],
      { examples: ['elf'] },
    ),
  ),
)
export const RuleIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('adventuring'),
        Type.Literal('appendix'),
        Type.Literal('combat'),
        Type.Literal('equipment'),
        Type.Literal('spellcasting'),
        Type.Literal('using-ability-scores'),
      ],
      { examples: ['adventuring'] },
    ),
  ),
)
export const RuleSectionIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('ability-checks'),
        Type.Literal('ability-scores-and-modifiers'),
        Type.Literal('actions-in-combat'),
        Type.Literal('advantage-and-disadvantage'),
        Type.Literal('between-adventures'),
        Type.Literal('casting-a-spell'),
        Type.Literal('cover'),
        Type.Literal('damage-and-healing'),
        Type.Literal('diseases'),
        Type.Literal('fantasy-historical-pantheons'),
        Type.Literal('madness'),
        Type.Literal('making-an-attack'),
        Type.Literal('mounted-combat'),
        Type.Literal('movement'),
        Type.Literal('movement-and-position'),
        Type.Literal('objects'),
        Type.Literal('poisons'),
        Type.Literal('proficiency-bonus'),
        Type.Literal('resting'),
        Type.Literal('saving-throws'),
        Type.Literal('sentient-magic-items'),
        Type.Literal('standard-exchange-rates'),
        Type.Literal('the-environment'),
        Type.Literal('the-order-of-combat'),
        Type.Literal('the-planes-of-existence'),
        Type.Literal('time'),
        Type.Literal('traps'),
        Type.Literal('underwater-combat'),
        Type.Literal('using-each-ability'),
        Type.Literal('what-is-a-spell'),
      ],
      { examples: ['traps'] },
    ),
  ),
)
export const SchoolFilterParamsSchema = resolver(toStandardSchemaV1(Type.Array(Type.String())))
export const SkillIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('acrobatics'),
        Type.Literal('animal-handling'),
        Type.Literal('arcana'),
        Type.Literal('athletics'),
        Type.Literal('deception'),
        Type.Literal('history'),
        Type.Literal('insight'),
        Type.Literal('intimidation'),
        Type.Literal('investigation'),
        Type.Literal('medicine'),
        Type.Literal('nature'),
        Type.Literal('perception'),
        Type.Literal('performance'),
        Type.Literal('persuasion'),
        Type.Literal('religion'),
        Type.Literal('sleight-of-hand'),
        Type.Literal('stealth'),
        Type.Literal('survival'),
      ],
      { examples: ['nature'] },
    ),
  ),
)
export const SpellIndexParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['sacred-flame'] })),
)
export const SpellLevelParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 9,
        () => 'must be <= 9',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const SubclassIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('berserker'),
        Type.Literal('champion'),
        Type.Literal('devotion'),
        Type.Literal('draconic'),
        Type.Literal('evocation'),
        Type.Literal('fiend'),
        Type.Literal('hunter'),
        Type.Literal('land'),
        Type.Literal('life'),
        Type.Literal('lore'),
        Type.Literal('open-hand'),
        Type.Literal('thief'),
      ],
      { examples: ['fiend'] },
    ),
  ),
)
export const SubraceIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('high-elf'),
        Type.Literal('hill-dwarf'),
        Type.Literal('lightfoot-halfling'),
        Type.Literal('rock-gnome'),
      ],
      { examples: ['hill-dwarf'] },
    ),
  ),
)
export const TraitIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('artificers-lore'),
        Type.Literal('brave'),
        Type.Literal('breath-weapon'),
        Type.Literal('damage-resistance'),
        Type.Literal('darkvision'),
        Type.Literal('draconic-ancestry'),
        Type.Literal('draconic-ancestry-black'),
        Type.Literal('draconic-ancestry-blue'),
        Type.Literal('draconic-ancestry-brass'),
        Type.Literal('draconic-ancestry-bronze'),
        Type.Literal('draconic-ancestry-copper'),
        Type.Literal('draconic-ancestry-gold'),
        Type.Literal('draconic-ancestry-green'),
        Type.Literal('draconic-ancestry-red'),
        Type.Literal('draconic-ancestry-silver'),
        Type.Literal('draconic-ancestry-white'),
        Type.Literal('dwarven-combat-training'),
        Type.Literal('dwarven-resilience'),
        Type.Literal('dwarven-toughness'),
        Type.Literal('elf-weapon-training'),
        Type.Literal('extra-language'),
        Type.Literal('fey-ancestry'),
        Type.Literal('gnome-cunning'),
        Type.Literal('halfling-nimbleness'),
        Type.Literal('hellish-resistance'),
        Type.Literal('high-elf-cantrip'),
        Type.Literal('infernal-legacy'),
        Type.Literal('keen-senses'),
        Type.Literal('lucky'),
        Type.Literal('menacing'),
        Type.Literal('naturally-stealthy'),
        Type.Literal('relentless-endurance'),
        Type.Literal('savage-attacks'),
        Type.Literal('skill-versatility'),
        Type.Literal('stonecunning'),
        Type.Literal('tinker'),
        Type.Literal('tool-proficiency'),
        Type.Literal('trance'),
      ],
      { examples: ['trance'] },
    ),
  ),
)
export const WeaponPropertyIndexParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union(
      [
        Type.Literal('ammunition'),
        Type.Literal('finesse'),
        Type.Literal('heavy'),
        Type.Literal('light'),
        Type.Literal('loading'),
        Type.Literal('monk'),
        Type.Literal('reach'),
        Type.Literal('special'),
        Type.Literal('thrown'),
        Type.Literal('two-handed'),
        Type.Literal('versatile'),
      ],
      { examples: ['ammunition'] },
    ),
  ),
)
