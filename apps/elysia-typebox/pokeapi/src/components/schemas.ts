import { t } from 'elysia'

export const VersionGroupSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const LanguageSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const AbilityChangeEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const AbilityChangeSchema = t.Object({
  version_group: VersionGroupSummarySchema,
  effect_entries: t.Readonly(
    t.Array(AbilityChangeEffectTextSchema, {
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const GenerationSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const AbilityNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const AbilityEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: t.String({ maxLength: 300, description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema,
})

export const AbilityFlavorTextSchema = t.Object({
  flavor_text: t.String({
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
  version_group: VersionGroupSummarySchema,
})

export const PokemonSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const AbilityPokemonDetailSchema = t.Object({
  is_hidden: t.Optional(
    t.Boolean({ description: 'Whether or not this a hidden ability for the referenced Pokémon.' }),
  ),
  slot: t.Integer({
    minimum: 1,
    maximum: 3,
    description:
      "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
  }),
  pokemon: PokemonSummarySchema,
})

export const AbilityDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  is_main_series: t.Optional(
    t.Boolean({
      description: 'Whether or not this ability originated in the main series of the video games.',
    }),
  ),
  generation: GenerationSummarySchema,
  names: t.Readonly(
    t.Array(AbilityNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  effect_entries: t.Readonly(
    t.Array(AbilityEffectTextSchema, {
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
  effect_changes: t.Readonly(
    t.Array(AbilityChangeSchema, {
      description: 'The list of previous effects this ability has had across version groups.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(AbilityFlavorTextSchema, {
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon: t.Readonly(
    t.Array(AbilityPokemonDetailSchema, {
      description: 'A list of Pokémon that could potentially have this ability.',
      readOnly: true,
    }),
  ),
})

export const AbilitySummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryFirmnessSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryFlavorSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryFlavorMapSchema = t.Object({
  potency: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'How powerful the referenced flavor is for this berry.',
  }),
  flavor: BerryFlavorSummarySchema,
})

export const ItemSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const TypeSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  growth_time: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
      }),
      t.Null(),
    ]),
  ),
  max_harvest: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 15,
        description:
          'The maximum number of these berries that can grow on one tree in Generation IV.',
      }),
      t.Null(),
    ]),
  ),
  natural_gift_power: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The power of the move "Natural Gift" when used with this Berry.',
      }),
      t.Null(),
    ]),
  ),
  size: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The size of this Berry, in millimeters.',
      }),
      t.Null(),
    ]),
  ),
  smoothness: t.Optional(
    t.Union([
      t.Integer({
        minimum: 20,
        maximum: 60,
        description: 'The smoothness of this Berry, used in making Pokéblocks or Poffins.',
      }),
      t.Null(),
    ]),
  ),
  soil_dryness: t.Optional(
    t.Union([
      t.Integer({
        minimum: 4,
        maximum: 35,
        description:
          'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
      }),
      t.Null(),
    ]),
  ),
  firmness: t.Union([BerryFirmnessSummarySchema, t.Null()], {
    description: 'The firmness of this berry, used in making Pokéblocks or Poffins.',
  }),
  flavors: t.Readonly(
    t.Array(BerryFlavorMapSchema, {
      description:
        'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
      readOnly: true,
    }),
  ),
  item: ItemSummarySchema,
  natural_gift_type: t.Union([TypeSummarySchema, t.Null()], {
    description: 'The type inherited by "Natural Gift" when used with this Berry.',
  }),
})

export const BerrySummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryFirmnessNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const BerryFirmnessDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  berries: t.Readonly(
    t.Array(BerrySummarySchema, {
      description: 'A list of the berries with this firmness.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(BerryFirmnessNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const BerryFlavorBerryMapSchema = t.Object({
  potency: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'How powerful the referenced flavor is for this berry.',
  }),
  berry: BerrySummarySchema,
})

export const ContestTypeSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const BerryFlavorNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const BerryFlavorDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  berries: t.Readonly(
    t.Array(BerryFlavorBerryMapSchema, {
      description: 'A list of the berries with this flavor.',
      readOnly: true,
    }),
  ),
  contest_type: ContestTypeSummarySchema,
  names: t.Readonly(
    t.Array(BerryFlavorNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const CharacteristicDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const StatSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const CharacteristicDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  gene_modulo: t.Integer({
    maximum: 9007199254740991,
    description: 'The remainder of the highest stat/IV divided by 5.',
  }),
  possible_values: t.Readonly(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description:
        'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
      readOnly: true,
    }),
  ),
  highest_stat: StatSummarySchema,
  descriptions: t.Readonly(
    t.Array(CharacteristicDescriptionSchema, {
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const CharacteristicSummarySchema = t.Object({
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ContestEffectEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ContestEffectFlavorTextSchema = t.Object({
  flavor_text: t.String({
    maxLength: 500,
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ContestEffectDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  appeal: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'The base number of hearts the user of this move gets.',
  }),
  jam: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: "The base number of hearts the user's opponent loses.",
  }),
  effect_entries: t.Readonly(
    t.Array(ContestEffectEffectTextSchema, {
      description: 'The result of this contest effect listed in different languages.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(ContestEffectFlavorTextSchema, {
      description: 'The flavor text of this contest effect listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const ContestEffectSummarySchema = t.Object({
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ContestTypeNameSchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name for this contest.' }),
  color: t.String({ maxLength: 10, description: "The color associated with this contest's name." }),
  language: LanguageSummarySchema,
})

export const ContestTypeDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  berry_flavor: t.Readonly(BerryFlavorSummarySchema),
  names: t.Readonly(
    t.Array(ContestTypeNameSchema, {
      description: 'The name of this contest type listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const CurrencyNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const CurrencyDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(CurrencyNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const CurrencySummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EggGroupNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonSpeciesSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EggGroupDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(EggGroupNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of all Pokémon species that are members of this egg group.',
      readOnly: true,
    }),
  ),
})

export const EggGroupSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EncounterConditionValueSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EncounterConditionNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const EncounterConditionDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  values: t.Readonly(
    t.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of possible values for this encounter condition.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(EncounterConditionNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const EncounterConditionSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EncounterConditionValueNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const EncounterConditionValueDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  condition: EncounterConditionSummarySchema,
  names: t.Readonly(
    t.Array(EncounterConditionValueNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const EncounterMethodNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const EncounterMethodDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  order: t.Optional(
    t.Union([
      t.Integer({ minimum: -1, maximum: 32767, description: 'A good value for sorting.' }),
      t.Null(),
    ]),
  ),
  names: t.Readonly(
    t.Array(EncounterMethodNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const EncounterMethodSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EncounterPokemonDetailSchema = t.Object({
  min_perfect_ivs: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 6,
        description: 'The minimum number of perfect IVs, or null if unspecified.',
      }),
      t.Null(),
    ]),
  ),
  always_shiny: t.Optional(
    t.Boolean({ description: 'Whether the encountered Pokémon is always shiny.' }),
  ),
  never_shiny: t.Optional(
    t.Boolean({ description: 'Whether the encountered Pokémon can never be shiny.' }),
  ),
  is_alpha: t.Optional(
    t.Boolean({ description: 'Whether the encountered Pokémon is an alpha Pokémon.' }),
  ),
})

export const EvolutionTriggerSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const LocationSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const RegionSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PokemonFormSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const NatureSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EvolutionVariableSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EvolutionConditionExpressionSchema = t.Object({
  expression: t.String({
    description:
      "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
  }),
  percentage_chance: t.Union([
    t.Number({
      format: 'double',
      description: 'Percentage chance of evolution under this condition (0-100)',
    }),
    t.Null(),
  ]),
  variables: t.Array(EvolutionVariableSummarySchema, {
    description: 'Evolution variables referenced in the expression',
  }),
})

export const PokemonEvolutionSchema = t.Object({
  version_group: VersionGroupSummarySchema,
  is_default: t.Optional(
    t.Boolean({
      description:
        "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
    }),
  ),
  item: t.Union([ItemSummarySchema, t.Null()], {
    description: 'The item required to cause evolution this into Pokémon species.',
  }),
  trigger: EvolutionTriggerSummarySchema,
  gender: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  held_item: t.Union([ItemSummarySchema, t.Null()], {
    description:
      'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
  }),
  known_move: t.Union([MoveSummarySchema, t.Null()], {
    description:
      'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  known_move_type: t.Union([TypeSummarySchema, t.Null()], {
    description:
      'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  location: t.Union([LocationSummarySchema, t.Null()], {
    description: 'The location the evolution must be triggered at.',
  }),
  min_level: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  min_happiness: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  min_beauty: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  min_affection: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  near_special_rock: t.Optional(
    t.Boolean({
      description:
        'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
    }),
  ),
  needs_multiplayer: t.Optional(
    t.Boolean({
      description:
        'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
    }),
  ),
  needs_overworld_rain: t.Optional(
    t.Boolean({
      description:
        'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
    }),
  ),
  party_species: t.Union([PokemonSpeciesSummarySchema, t.Null()], {
    description:
      'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
  }),
  party_type: t.Union([TypeSummarySchema, t.Null()], {
    description:
      'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
  }),
  relative_physical_stats: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 1,
        description:
          "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
      }),
      t.Null(),
    ]),
  ),
  time_of_day: t.Optional(
    t.String({ maxLength: 10, description: 'The required time of day. Day or night.' }),
  ),
  trade_species: t.Union([PokemonSpeciesSummarySchema, t.Null()], {
    description: 'Pokémon species for which this one must be traded.',
  }),
  turn_upside_down: t.Optional(
    t.Boolean({
      description:
        'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
    }),
  ),
  region: t.Union([RegionSummarySchema, t.Null()], {
    description: 'The required region in which this evolution can occur.',
  }),
  required_pokemon_form: t.Union([PokemonFormSummarySchema, t.Null()], {
    description: 'The Pokémon form required before evolving, or null if unrestricted.',
  }),
  evolved_pokemon_form: t.Union([PokemonFormSummarySchema, t.Null()], {
    description: 'The Pokémon form produced by this evolution, or null if unspecified.',
  }),
  used_move: t.Union([MoveSummarySchema, t.Null()], {
    description:
      'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  min_move_count: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  min_steps: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  min_damage_taken: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
      }),
      t.Null(),
    ]),
  ),
  allowed_natures: t.Readonly(
    t.Union([
      t.Array(NatureSummarySchema, {
        description: 'The natures that allow this evolution, or null if unrestricted.',
        readOnly: true,
      }),
      t.Null(),
    ]),
  ),
  condition_expression: t.Readonly(
    t.Union([EvolutionConditionExpressionSchema, t.Null()], {
      description:
        'An additional evolution condition expressed in reverse Polish notation, or null if none.',
      readOnly: true,
    }),
  ),
})

export const EvolutionChainLinkSchema = t.Recursive((Self) =>
  t.Object({
    is_baby: t.Boolean({
      description:
        'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
    }),
    species: PokemonSpeciesSummarySchema,
    evolution_details: t.Array(PokemonEvolutionSchema, {
      description:
        'All details regarding the specific details of the referenced Pokémon species evolution.',
    }),
    evolves_to: t.Readonly(
      t.Array(Self, { description: 'A List of chain objects.', readOnly: true }),
    ),
  }),
)

export const EvolutionChainDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  baby_trigger_item: t.Union([ItemSummarySchema, t.Null()], {
    description:
      'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
  }),
  chain: t.Readonly(EvolutionChainLinkSchema),
})

export const EvolutionChainSummarySchema = t.Object({
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const EvolutionTriggerNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const EvolutionTriggerDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(EvolutionTriggerNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of pokemon species that result from this evolution trigger.',
      readOnly: true,
    }),
  ),
})

export const EvolutionVariableDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const EvolutionVariableNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const EvolutionVariableDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  symbol: t.String({
    maxLength: 10,
    description: 'The symbol used for this variable in evolution condition expressions.',
  }),
  data_type: t.Optional(
    t.String({ maxLength: 20, description: 'The data type of this variable.' }),
  ),
  source: t.Optional(t.String({ maxLength: 20, description: 'The source of the variable value.' })),
  version_group: VersionGroupSummarySchema,
  names: t.Readonly(
    t.Array(EvolutionVariableNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  descriptions: t.Readonly(
    t.Array(EvolutionVariableDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const ExperienceSchema = t.Object({
  level: t.Integer({ minimum: 1, maximum: 100, description: 'The level gained.' }),
  experience: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The amount of experience required to reach the referenced level.',
  }),
})

export const GenderPokemonSpeciesSchema = t.Object({
  rate: t.Integer({
    maximum: 9007199254740991,
    description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
  }),
  pokemon_species: PokemonSpeciesSummarySchema,
})

export const GenderDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  pokemon_species_details: t.Readonly(
    t.Array(GenderPokemonSpeciesSchema, {
      description:
        'A list of Pokémon species that can be this gender and how likely it is that they will be.',
      readOnly: true,
    }),
  ),
  required_for_evolution: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description:
        'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
      readOnly: true,
    }),
  ),
})

export const GenderSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const GenerationNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const GenerationDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  abilities: t.Readonly(
    t.Array(AbilitySummarySchema, {
      description: 'A list of abilities that were introduced in this generation.',
      readOnly: true,
    }),
  ),
  main_region: RegionSummarySchema,
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that were introduced in this generation.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(GenerationNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of Pokémon species that were introduced in this generation.',
      readOnly: true,
    }),
  ),
  types: t.Readonly(
    t.Array(TypeSummarySchema, {
      description: 'A list of types that were introduced in this generation.',
      readOnly: true,
    }),
  ),
  version_groups: t.Readonly(
    t.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups that were introduced in this generation.',
      readOnly: true,
    }),
  ),
})

export const GrowthRateDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const GrowthRateDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  formula: t.String({
    maxLength: 500,
    description: 'The formula used to calculate the rate at which the Pokémon species gains level.',
  }),
  descriptions: t.Readonly(
    t.Array(GrowthRateDescriptionSchema, {
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
  ),
  levels: t.Readonly(
    t.Array(ExperienceSchema, {
      description:
        'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of Pokémon species that gain levels at this growth rate.',
      readOnly: true,
    }),
  ),
})

export const GrowthRateSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemAttributeDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const ItemAttributeNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ItemAttributeDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  descriptions: t.Readonly(
    t.Array(ItemAttributeDescriptionSchema, {
      description: 'The description of this item attribute listed in different languages.',
      readOnly: true,
    }),
  ),
  items: t.Readonly(
    t.Array(ItemSummarySchema, {
      description: 'A list of items that have this attribute.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(ItemAttributeNameSchema, {
      description: 'The name of this item attribute listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const ItemAttributeSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemCategoryNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ItemPocketSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemCategoryDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  items: t.Readonly(
    t.Array(ItemSummarySchema, {
      description: 'A list of items that are a part of this category.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(ItemCategoryNameSchema, {
      description: 'The name of this item category listed in different languages.',
      readOnly: true,
    }),
  ),
  pocket: ItemPocketSummarySchema,
})

export const ItemCategorySummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemFlingEffectSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: t.String({ maxLength: 300, description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema,
})

export const ItemFlavorTextSchema = t.Object({
  text: t.String({
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  version_group: VersionGroupSummarySchema,
  language: LanguageSummarySchema,
})

export const ItemGameIndexSchema = t.Object({
  game_index: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The internal id of an API resource within game data.',
  }),
  generation: GenerationSummarySchema,
})

export const ItemPriceSchema = t.Object({
  purchase_price: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description:
          'The purchase price in this currency and version group, or null if unavailable.',
      }),
      t.Null(),
    ]),
  ),
  sell_price: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 2147483647,
        description: 'The sell price in this currency and version group, or null if unavailable.',
      }),
      t.Null(),
    ]),
  ),
  currency: CurrencySummarySchema,
  version_group: VersionGroupSummarySchema,
})

export const ItemNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const VersionSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PokemonHeldItemVersionSchema = t.Object({
  rarity: t.Integer({ maximum: 9007199254740991, description: 'How often the item is held.' }),
  version: VersionSummarySchema,
})

export const PokemonHeldItemSchema = t.Object({
  pokemon: PokemonSummarySchema,
  version_details: t.Array(PokemonHeldItemVersionSchema, {
    description: 'The details for the version that this item is held in by the Pokémon.',
  }),
})

export const ItemSpritesSchema = t.Object({
  default: t.Union([t.String({ description: 'The default depiction of this item.' }), t.Null()]),
})

export const MachineSummarySchema = t.Object({
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const ItemMachineSchema = t.Object({
  machine: MachineSummarySchema,
  version_group: VersionGroupSummarySchema,
})

export const ItemDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  fling_power: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 130,
        description: 'The power of the move Fling when used with this item.',
      }),
      t.Null(),
    ]),
  ),
  fling_effect: t.Union([ItemFlingEffectSummarySchema, t.Null()], {
    description: 'The effect of the move Fling when used with this item.',
  }),
  attributes: t.Readonly(
    t.Array(ItemAttributeSummarySchema, {
      description: 'A list of attributes this item has.',
      readOnly: true,
    }),
  ),
  category: ItemCategorySummarySchema,
  effect_entries: t.Readonly(
    t.Array(ItemEffectTextSchema, {
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(ItemFlavorTextSchema, {
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
  game_indices: t.Readonly(
    t.Array(ItemGameIndexSchema, {
      description: 'A list of game indices relevent to this item by generation.',
      readOnly: true,
    }),
  ),
  prices: t.Readonly(
    t.Array(ItemPriceSchema, {
      description:
        'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(ItemNameSchema, {
      description: 'The name of this item listed in different languages.',
      readOnly: true,
    }),
  ),
  held_by_pokemon: t.Readonly(
    t.Array(PokemonHeldItemSchema, {
      description: 'A list of Pokémon that might be found in the wild holding this item.',
      readOnly: true,
    }),
  ),
  sprites: t.Readonly(ItemSpritesSchema),
  baby_trigger_for: t.Readonly(
    t.Union([EvolutionChainSummarySchema, t.Null()], {
      description: 'An evolution chain this item requires to produce a bay during mating.',
      readOnly: true,
    }),
  ),
  machines: t.Readonly(
    t.Array(ItemMachineSchema, {
      description: 'A list of the machines related to this item.',
      readOnly: true,
    }),
  ),
})

export const ItemFlingEffectEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ItemFlingEffectDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  effect_entries: t.Readonly(
    t.Array(ItemFlingEffectEffectTextSchema, {
      description: 'The result of this fling effect listed in different languages.',
      readOnly: true,
    }),
  ),
  items: t.Readonly(
    t.Array(ItemSummarySchema, {
      description: 'A list of items that have this fling effect.',
      readOnly: true,
    }),
  ),
})

export const ItemPocketNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const ItemPocketDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  categories: t.Readonly(
    t.Array(ItemCategorySummarySchema, {
      description: 'A list of item categories that are relevant to this item pocket.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(ItemPocketNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const LanguageNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const LanguageDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  official: t.Optional(
    t.Boolean({ description: 'Whether or not the games are published in this language.' }),
  ),
  iso639: t.String({
    maxLength: 10,
    description:
      'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
  }),
  iso3166: t.String({
    maxLength: 2,
    description:
      'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
  }),
  names: t.Readonly(
    t.Array(LanguageNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const LocationAreaEncounterVersionDetailSchema = t.Object({
  rate: t.Integer({
    maximum: 9007199254740991,
    description: 'The chance of an encounter to occur.',
  }),
  version: VersionSummarySchema,
})

export const LocationAreaEncounterRateSchema = t.Object({
  encounter_method: EncounterMethodSummarySchema,
  version_details: t.Array(LocationAreaEncounterVersionDetailSchema, {
    description: 'The chance of the encounter to occur on a version of the game.',
  }),
})

export const LocationAreaNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const LocationAreaEncounterDetailSchema = t.Object({
  min_level: t.Integer({
    maximum: 9007199254740991,
    description: 'The lowest level the Pokémon could be encountered at.',
  }),
  max_level: t.Integer({
    maximum: 9007199254740991,
    description: 'The highest level the Pokémon could be encountered at.',
  }),
  chance: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Percent chance that this encounter will occur.',
      default: 0,
    }),
  ),
  method: t.Optional(EncounterMethodSummarySchema),
  condition_values: t.Readonly(
    t.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of condition values that must be in effect for this encounter to occur.',
      readOnly: true,
    }),
  ),
  pokemon_details: t.Readonly(
    t.Union([EncounterPokemonDetailSchema, t.Null()], {
      description: 'Additional properties of the encountered Pokémon, or null if unspecified.',
      readOnly: true,
    }),
  ),
})

export const LocationAreaPokemonEncounterVersionSchema = t.Object({
  version: VersionSummarySchema,
  max_chance: t.Integer({
    maximum: 9007199254740991,
    description: 'The total percentage of all encounter potential.',
  }),
  encounter_details: t.Array(LocationAreaEncounterDetailSchema, {
    description: 'A list of encounters and their specifics.',
  }),
})

export const LocationAreaPokemonEncounterSchema = t.Object({
  pokemon: PokemonSummarySchema,
  version_details: t.Array(LocationAreaPokemonEncounterVersionSchema, {
    description:
      'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
  }),
})

export const LocationAreaDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  game_index: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The internal id of an API resource within game data.',
  }),
  encounter_method_rates: t.Readonly(
    t.Array(LocationAreaEncounterRateSchema, {
      description:
        'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
      readOnly: true,
    }),
  ),
  location: LocationSummarySchema,
  names: t.Readonly(
    t.Array(LocationAreaNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_encounters: t.Readonly(
    t.Array(LocationAreaPokemonEncounterSchema, {
      description:
        'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
      readOnly: true,
    }),
  ),
})

export const LocationAreaSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const LocationNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const LocationGameIndexSchema = t.Object({
  game_index: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The internal id of an API resource within game data.',
  }),
  generation: GenerationSummarySchema,
})

export const LocationDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  region: t.Union([RegionSummarySchema, t.Null()], {
    description: 'The region this location can be found in.',
  }),
  names: t.Readonly(
    t.Array(LocationNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  game_indices: t.Readonly(
    t.Array(LocationGameIndexSchema, {
      description: 'A list of game indices relevent to this location by generation.',
      readOnly: true,
    }),
  ),
  areas: t.Readonly(
    t.Array(LocationAreaSummarySchema, {
      description: 'Areas that can be found within this location.',
      readOnly: true,
    }),
  ),
})

export const MachineDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  item: ItemSummarySchema,
  version_group: VersionGroupSummarySchema,
  move: MoveSummarySchema,
})

export const MoveBattleStyleNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveBattleStyleDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(MoveBattleStyleNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const MoveBattleStyleSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveEffectEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: t.String({ maxLength: 300, description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema,
})

export const MoveChangeSchema = t.Object({
  accuracy: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The percent value of how likely this move is to be successful.',
      }),
      t.Null(),
    ]),
  ),
  power: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 250,
        description:
          'The base power before the listed version group, or null if power did not change.',
      }),
      t.Null(),
    ]),
  ),
  pp: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 40,
        description: 'Power points. The number of times this move can be used.',
      }),
      t.Null(),
    ]),
  ),
  effect_chance: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      description: 'The percent value of how likely it is this moves effect will take effect.',
    }),
    t.Null(),
  ]),
  effect_entries: t.Readonly(
    t.Array(MoveEffectEffectTextSchema, {
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
  ),
  type: t.Union([TypeSummarySchema, t.Null()], { description: 'The elemental type of this move.' }),
  version_group: VersionGroupSummarySchema,
})

export const MoveComboUsageSchema = t.Object({
  use_before: t.Union([
    t.Array(MoveSummarySchema, { description: 'A list of moves to use before this move.' }),
    t.Null(),
  ]),
  use_after: t.Union([
    t.Array(MoveSummarySchema, { description: 'A list of moves to use after this move.' }),
    t.Null(),
  ]),
})

export const MoveCombosSchema = t.Object({
  normal: MoveComboUsageSchema,
  super: MoveComboUsageSchema,
})

export const MoveDamageClassDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const MoveDamageClassNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveDamageClassDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  descriptions: t.Readonly(
    t.Array(MoveDamageClassDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that fall into this damage class.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(MoveDamageClassNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const MoveDamageClassSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveEffectChangeEffectTextSchema = t.Object({
  effect: t.String({
    maxLength: 6000,
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveEffectChangeSchema = t.Object({
  version_group: VersionGroupSummarySchema,
  effect_entries: t.Readonly(
    t.Array(MoveEffectChangeEffectTextSchema, {
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const MoveMetaAilmentSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveMetaCategorySummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveMetaSchema = t.Object({
  ailment: MoveMetaAilmentSummarySchema,
  category: MoveMetaCategorySummarySchema,
  min_hits: t.Optional(
    t.Union([
      t.Integer({
        minimum: 2,
        maximum: 6,
        description:
          'The minimum number of times this move hits. Null if it always only hits once.',
      }),
      t.Null(),
    ]),
  ),
  max_hits: t.Optional(
    t.Union([
      t.Integer({
        minimum: 2,
        maximum: 10,
        description:
          'The maximum number of times this move hits. Null if it always only hits once.',
      }),
      t.Null(),
    ]),
  ),
  min_turns: t.Optional(
    t.Union([
      t.Integer({
        minimum: 2,
        maximum: 15,
        description:
          'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
      }),
      t.Null(),
    ]),
  ),
  max_turns: t.Optional(
    t.Union([
      t.Integer({
        minimum: 2,
        maximum: 15,
        description:
          'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
      }),
      t.Null(),
    ]),
  ),
  drain: t.Optional(
    t.Union([
      t.Integer({
        minimum: -100,
        maximum: 100,
        description:
          'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
      }),
      t.Null(),
    ]),
  ),
  healing: t.Optional(
    t.Union([
      t.Integer({
        minimum: -100,
        maximum: 100,
        description:
          "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
      }),
      t.Null(),
    ]),
  ),
  crit_rate: t.Optional(
    t.Union([
      t.Integer({ minimum: 0, maximum: 8, description: 'Critical hit rate bonus.' }),
      t.Null(),
    ]),
  ),
  ailment_chance: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The likelihood this attack will cause an ailment.',
      }),
      t.Null(),
    ]),
  ),
  flinch_chance: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The likelihood this attack will cause the target Pokémon to flinch.',
      }),
      t.Null(),
    ]),
  ),
  stat_chance: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The likelihood this attack will cause a stat change in the target Pokémon.',
      }),
      t.Null(),
    ]),
  ),
})

export const MoveNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveMetaStatChangeSchema = t.Object({
  change: t.Integer({ minimum: -6, maximum: 6, description: 'The amount of change.' }),
  stat: StatSummarySchema,
})

export const SuperContestEffectSummarySchema = t.Object({
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveTargetSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveFlavorTextSchema = t.Object({
  flavor_text: t.String({
    description: 'The localized flavor text for an api resource in a specific language.',
  }),
  language: LanguageSummarySchema,
  version_group: VersionGroupSummarySchema,
})

export const MoveDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  accuracy: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'The percent value of how likely this move is to be successful.',
      }),
      t.Null(),
    ]),
  ),
  effect_chance: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      description: 'The percent value of how likely it is this moves effect will happen.',
    }),
    t.Null(),
  ]),
  pp: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 40,
        description: 'Power points. The number of times this move can be used.',
      }),
      t.Null(),
    ]),
  ),
  priority: t.Optional(
    t.Union([
      t.Integer({
        minimum: -8,
        maximum: 8,
        description:
          'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
      }),
      t.Null(),
    ]),
  ),
  power: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The base power of this move, or null if it has no fixed base power.',
      }),
      t.Null(),
    ]),
  ),
  contest_combos: t.Readonly(
    t.Union([MoveCombosSchema, t.Null()], {
      description: 'A detail of normal and super contest combos that require this move.',
      readOnly: true,
    }),
  ),
  contest_type: t.Union([ContestTypeSummarySchema, t.Null()], {
    description: 'The type of appeal this move gives a Pokémon when used in a contest.',
  }),
  contest_effect: t.Union([ContestEffectSummarySchema, t.Null()], {
    description: 'The effect the move has when used in a contest.',
  }),
  damage_class: MoveDamageClassSummarySchema,
  effect_entries: t.Readonly(
    t.Array(MoveEffectEffectTextSchema, {
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
  ),
  effect_changes: t.Readonly(
    t.Array(MoveEffectChangeSchema, {
      description:
        'The list of previous effects this move has had across version groups of the games.',
      readOnly: true,
    }),
  ),
  generation: GenerationSummarySchema,
  meta: t.Readonly(
    t.Union([MoveMetaSchema, t.Null()], {
      description: 'Metadata about this move',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(MoveNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  past_values: t.Readonly(
    t.Array(MoveChangeSchema, {
      description: 'A list of move resource value changes across version groups of the game.',
      readOnly: true,
    }),
  ),
  stat_changes: t.Readonly(
    t.Array(MoveMetaStatChangeSchema, {
      description: 'A list of stats this moves effects and how much it effects them.',
      readOnly: true,
    }),
  ),
  super_contest_effect: t.Union([SuperContestEffectSummarySchema, t.Null()], {
    description: 'The effect the move has when used in a super contest.',
  }),
  target: MoveTargetSummarySchema,
  type: TypeSummarySchema,
  machines: t.Readonly(
    t.Array(ItemMachineSchema, {
      description: 'A list of the machines that teach this move.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(MoveFlavorTextSchema, {
      description: 'The flavor text of this move listed in different languages.',
      readOnly: true,
    }),
  ),
  learned_by_pokemon: t.Readonly(
    t.Array(PokemonSummarySchema, {
      description: 'List of Pokemon that can learn the move',
      readOnly: true,
    }),
  ),
})

export const MoveLearnMethodDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const MoveLearnMethodNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveLearnMethodDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(MoveLearnMethodNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  descriptions: t.Readonly(
    t.Array(MoveLearnMethodDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  version_groups: t.Readonly(
    t.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups where moves can be learned through this method.',
      readOnly: true,
    }),
  ),
})

export const MoveLearnMethodSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const MoveMetaAilmentNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveMetaAilmentDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that cause this ailment.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(MoveMetaAilmentNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const MoveMetaCategoryDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const MoveMetaCategoryDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  descriptions: t.Readonly(
    t.Array(MoveMetaCategoryDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that fall into this category.',
      readOnly: true,
    }),
  ),
})

export const MoveStatChangeSchema = t.Object({
  change: t.Integer({
    minimum: -6,
    maximum: 6,
    description: 'The maximum amount of change to the referenced stat.',
  }),
  move: MoveSummarySchema,
})

export const MoveTargetDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const MoveTargetNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const MoveTargetDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  descriptions: t.Readonly(
    t.Array(MoveTargetDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that that are directed at this target.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(MoveTargetNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const NatureBattleStylePreferenceSchema = t.Object({
  low_hp_preference: t.Integer({
    minimum: 0,
    maximum: 100,
    description: 'Chance of using the move, in percent, if HP is under one half.',
  }),
  high_hp_preference: t.Integer({
    minimum: 0,
    maximum: 100,
    description: 'Chance of using the move, in percent, if HP is over one half.',
  }),
  move_battle_style: MoveBattleStyleSummarySchema,
})

export const PokeathlonStatSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const NaturePokeathlonStatSchema = t.Object({
  max_change: t.Integer({ minimum: -2, maximum: 2, description: 'The amount of change.' }),
  pokeathlon_stat: PokeathlonStatSummarySchema,
})

export const NatureNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const NatureDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  decreased_stat: t.Union([StatSummarySchema, t.Null()], {
    description: 'The stat decreased by 10% in Pokémon with this nature.',
  }),
  increased_stat: t.Union([StatSummarySchema, t.Null()], {
    description: 'The stat increased by 10% in Pokémon with this nature.',
  }),
  likes_flavor: t.Union([BerryFlavorSummarySchema, t.Null()], {
    description: 'The flavor liked by Pokémon with this nature.',
  }),
  hates_flavor: t.Union([BerryFlavorSummarySchema, t.Null()], {
    description: 'The flavor hated by Pokémon with this nature.',
  }),
  pokeathlon_stat_changes: t.Readonly(
    t.Array(NaturePokeathlonStatSchema, {
      description: 'A list of Pokéathlon stats this nature effects and how much it effects them.',
      readOnly: true,
    }),
  ),
  move_battle_style_preferences: t.Readonly(
    t.Array(NatureBattleStylePreferenceSchema, {
      description:
        'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(NatureNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const PaginatedAbilitySummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/ability/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/ability/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(AbilitySummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedBerryFirmnessSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry-firmness/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry-firmness/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(BerryFirmnessSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedBerryFlavorSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry-flavor/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry-flavor/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(BerryFlavorSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedBerrySummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/berry/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(BerrySummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedCharacteristicSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/characteristic/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/characteristic/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(CharacteristicSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedContestEffectSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/contest-effect/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/contest-effect/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ContestEffectSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedContestTypeSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/contest-type/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/contest-type/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ContestTypeSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedCurrencySummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/currency/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/currency/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(CurrencySummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedEggGroupSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/egg-group/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/egg-group/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EggGroupSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedEncounterConditionSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-condition/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-condition/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EncounterConditionSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedEncounterConditionValueSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-condition-value/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-condition-value/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EncounterConditionValueSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedEncounterMethodSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-method/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/encounter-method/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EncounterMethodSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedEvolutionChainSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-chain/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-chain/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EvolutionChainSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedEvolutionTriggerSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-trigger/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-trigger/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EvolutionTriggerSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedEvolutionVariableSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-variable/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/evolution-variable/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(EvolutionVariableSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedGenderSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/gender/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/gender/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(GenderSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedGenerationSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/generation/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/generation/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(GenerationSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedGrowthRateSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/growth-rate/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/growth-rate/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(GrowthRateSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedItemAttributeSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-attribute/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-attribute/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ItemAttributeSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedItemCategorySummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-category/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-category/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ItemCategorySummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedItemFlingEffectSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-fling-effect/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-fling-effect/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ItemFlingEffectSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedItemPocketSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-pocket/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item-pocket/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ItemPocketSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedItemSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/item/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(ItemSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedLanguageSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/language/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/language/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(LanguageSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedLocationAreaSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/location-area/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/location-area/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(LocationAreaSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedLocationSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/location/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/location/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(LocationSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedMachineSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/machine/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/machine/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MachineSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedMoveBattleStyleSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-battle-style/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-battle-style/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveBattleStyleSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedMoveDamageClassSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-damage-class/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-damage-class/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveDamageClassSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedMoveLearnMethodSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-learn-method/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-learn-method/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveLearnMethodSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedMoveMetaAilmentSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-ailment/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-ailment/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveMetaAilmentSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedMoveMetaCategorySummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-category/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-category/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveMetaCategorySummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedMoveSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedMoveTargetSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-target/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/move-target/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(MoveTargetSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedNatureSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/nature/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/nature/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(NatureSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PalParkAreaSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PaginatedPalParkAreaSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pal-park-area/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pal-park-area/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PalParkAreaSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedPokeathlonStatSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokeathlon-stat/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokeathlon-stat/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokeathlonStatSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PokedexSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PaginatedPokedexSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokedex/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokedex/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokedexSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PokemonColorSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PaginatedPokemonColorSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-color/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-color/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonColorSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedPokemonFormSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-form/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-form/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonFormSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PokemonHabitatSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PaginatedPokemonHabitatSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-habitat/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-habitat/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonHabitatSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PokemonShapeSummarySchema = t.Object({
  name: t.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
  url: t.Readonly(
    t.String({ format: 'uri', description: 'The URL of the referenced resource.', readOnly: true }),
  ),
})

export const PaginatedPokemonShapeSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-shape/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-shape/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonShapeSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedPokemonSpeciesSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-species/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon-species/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonSpeciesSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedPokemonSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/pokemon/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(PokemonSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedRegionSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/region/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/region/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(RegionSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedStatSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/stat/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/stat/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(StatSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedSuperContestEffectSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/super-contest-effect/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/super-contest-effect/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(SuperContestEffectSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedTypeSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/type/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/type/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(TypeSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PaginatedVersionGroupSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/version-group/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/version-group/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(VersionGroupSummarySchema, {
    description: 'A list of API resources on this page.',
  }),
})

export const PaginatedVersionSummaryListSchema = t.Object({
  count: t.Integer({
    maximum: 9007199254740991,
    example: 100,
    description: 'The total number of resources available from this API.',
  }),
  next: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/version/?offset=40&limit=20',
        description: 'The URL for the next page in the list, or null if there is no next page.',
      }),
      t.Null(),
    ]),
  ),
  previous: t.Optional(
    t.Union([
      t.String({
        format: 'uri',
        example: 'https://pokeapi.co/api/v2/version/?offset=0&limit=20',
        description:
          'The URL for the previous page in the list, or null if there is no previous page.',
      }),
      t.Null(),
    ]),
  ),
  results: t.Array(VersionSummarySchema, { description: 'A list of API resources on this page.' }),
})

export const PalParkAreaNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PalParkEncounterSchema = t.Object({
  base_score: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'The base score given to the player when this Pokémon is caught during a pal park run.',
      }),
      t.Null(),
    ]),
  ),
  rate: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'The base rate for encountering this Pokémon in this pal park area.',
  }),
  pokemon_species: PokemonSpeciesSummarySchema,
})

export const PalParkAreaDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(PalParkAreaNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_encounters: t.Readonly(
    t.Array(PalParkEncounterSchema, {
      description: 'A list of Pokémon encountered in thi pal park area along with details.',
      readOnly: true,
    }),
  ),
})

export const PokeapiMetaResponseSchema = t.Object({
  deploy_date: t.Union([
    t.String({ description: 'The deployment time as a Unix timestamp string.' }),
    t.Null(),
  ]),
  hash: t.Union([
    t.String({ description: 'The source commit hash used for this deployment.' }),
    t.Null(),
  ]),
  tag: t.Union([
    t.String({ description: 'The deployment tag, or null if the deployment has no tag.' }),
    t.Null(),
  ]),
})

export const PokeathlonStatAffectingNatureSchema = t.Object({
  max_change: t.Integer({
    minimum: -2,
    maximum: 2,
    description: 'The maximum amount of change to the referenced Pokéathlon stat.',
  }),
  nature: NatureSummarySchema,
})

export const PokeathlonStatAffectingNaturesSchema = t.Object({
  increase: t.Array(PokeathlonStatAffectingNatureSchema, {
    description: 'A list of natures and how they change the referenced Pokéathlon stat.',
  }),
  decrease: t.Array(PokeathlonStatAffectingNatureSchema, {
    description: 'A list of natures and how they change the referenced Pokéathlon stat.',
  }),
})

export const PokeathlonStatNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokeathlonStatDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  affecting_natures: t.Readonly(PokeathlonStatAffectingNaturesSchema),
  names: t.Readonly(
    t.Array(PokeathlonStatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const PokedexDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const PokedexNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonDexNumberSchema = t.Object({
  entry_number: t.Integer({
    maximum: 9007199254740991,
    description: 'The index of this Pokémon species entry within the Pokédex.',
  }),
  pokemon_species: PokemonSpeciesSummarySchema,
})

export const PokedexDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  is_main_series: t.Optional(
    t.Boolean({
      description: 'Whether or not this Pokédex originated in the main series of the video games.',
    }),
  ),
  descriptions: t.Readonly(
    t.Array(PokedexDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(PokedexNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_entries: t.Readonly(
    t.Array(PokemonDexNumberSchema, {
      description: 'A list of Pokémon catalogued in this Pokédex and their indexes.',
      readOnly: true,
    }),
  ),
  region: t.Union([RegionSummarySchema, t.Null()], {
    description: 'The region this Pokédex catalogues Pokémon for.',
  }),
  version_groups: t.Readonly(
    t.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups this Pokédex is relevant to.',
      readOnly: true,
    }),
  ),
})

export const PokemonAbilitySchema = t.Object({
  is_hidden: t.Optional(t.Boolean({ description: 'Whether or not this is a hidden ability.' })),
  slot: t.Integer({
    minimum: 1,
    maximum: 3,
    description: 'The slot this ability occupies in this Pokémon species.',
  }),
  ability: AbilitySummarySchema,
})

export const PokemonAbilityPastSchema = t.Object({
  is_hidden: t.Optional(t.Boolean({ description: 'Whether or not this is a hidden ability.' })),
  slot: t.Integer({
    minimum: 1,
    maximum: 3,
    description: 'The slot this ability occupies in this Pokémon species.',
  }),
  ability: t.Union([AbilitySummarySchema, t.Null()], {
    description: 'The ability the Pokémon may have.',
  }),
})

export const PokemonColorNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonColorDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(PokemonColorNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that have this color.',
      readOnly: true,
    }),
  ),
})

export const PokemonCriesSchema = t.Object({
  latest: t.Union([
    t.String({ description: "The latest depiction of this Pokémon's cry." }),
    t.Null(),
  ]),
  legacy: t.Union([
    t.String({ description: "The legacy depiction of this Pokémon's cry." }),
    t.Null(),
  ]),
})

export const PokemonPastAbilitySchema = t.Object({
  abilities: t.Array(PokemonAbilityPastSchema, {
    description:
      'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
  }),
  generation: GenerationSummarySchema,
})

export const PokemonGameIndexSchema = t.Object({
  game_index: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The internal id of an API resource within game data.',
  }),
  version: VersionSummarySchema,
})

export const PokemonHeldItemSummarySchema = t.Object({
  item: ItemSummarySchema,
  version_details: t.Array(PokemonHeldItemVersionSchema, {
    description: 'The details of the different versions in which the item is held.',
  }),
})

export const PokemonMoveVersionGroupSchema = t.Object({
  level_learned_at: t.Integer({
    maximum: 9007199254740991,
    description: 'The minimum level to learn the move.',
  }),
  move_learn_method: MoveLearnMethodSummarySchema,
  version_group: VersionGroupSummarySchema,
  order: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
      }),
      t.Null(),
    ]),
  ),
  enhancement_level: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
      }),
      t.Null(),
    ]),
  ),
})

export const PokemonMoveSchema = t.Object({
  move: MoveSummarySchema,
  version_group_details: t.Array(PokemonMoveVersionGroupSchema, {
    description: 'The details of the version in which the Pokémon can learn the move.',
  }),
})

export const PokemonSpritesOtherDreamWorldSchema = t.Object({
  front_default: t.Union([
    t.String({
      description:
        'The URL of the default Pokémon Dream World front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_female: t.Union([
    t.String({
      description: 'The URL of the female Pokémon Dream World front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
})

export const PokemonSpritesOtherHomeSchema = t.Object({
  front_default: t.Union([
    t.String({
      description: 'The URL of the default Pokémon HOME front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_female: t.Union([
    t.String({
      description: 'The URL of the female Pokémon HOME front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_shiny: t.Union([
    t.String({
      description: 'The URL of the shiny Pokémon HOME front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_shiny_female: t.Union([
    t.String({
      description: 'The URL of the shiny female Pokémon HOME front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
})

export const PokemonSpritesOtherShowdownSchema = t.Object({
  front_default: t.Union([
    t.String({
      description: 'The URL of the default Pokémon Showdown front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_female: t.Union([
    t.String({
      description: 'The URL of the female Pokémon Showdown front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_shiny: t.Union([
    t.String({
      description: 'The URL of the shiny Pokémon Showdown front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_shiny_female: t.Union([
    t.String({
      description:
        'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  back_default: t.Union([
    t.String({
      description: 'The URL of the default Pokémon Showdown back image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  back_female: t.Union([
    t.String({
      description: 'The URL of the female Pokémon Showdown back image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  back_shiny: t.Union([
    t.String({
      description: 'The URL of the shiny Pokémon Showdown back image, or null if unavailable.',
    }),
    t.Null(),
  ]),
  back_shiny_female: t.Union([
    t.String({
      description:
        'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
    }),
    t.Null(),
  ]),
})

export const PokemonSpritesOtherOfficialArtworkSchema = t.Object({
  front_default: t.Union([
    t.String({
      description: 'The URL of the default front official artwork, or null if unavailable.',
    }),
    t.Null(),
  ]),
  front_shiny: t.Union([
    t.String({
      description: 'The URL of the shiny front official artwork, or null if unavailable.',
    }),
    t.Null(),
  ]),
  versions: t.Optional(
    t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
      description:
        'Additional official artwork grouped by version. Available keys vary by resource.',
    }),
  ),
})

export const PokemonSpritesOtherSchema = t.Object({
  dream_world: t.Optional(PokemonSpritesOtherDreamWorldSchema),
  home: t.Optional(PokemonSpritesOtherHomeSchema),
  showdown: t.Optional(PokemonSpritesOtherShowdownSchema),
  'official-artwork': t.Optional(PokemonSpritesOtherOfficialArtworkSchema),
})

export const PokemonSpritesSchema = t.Object({
  front_default: t.Union([
    t.String({ description: 'The default depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_shiny: t.Union([
    t.String({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_female: t.Union([
    t.String({ description: 'The female depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_shiny_female: t.Union([
    t.String({
      description: 'The shiny female depiction of this Pokémon from the front in battle.',
    }),
    t.Null(),
  ]),
  back_default: t.Union([
    t.String({ description: 'The default depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_shiny: t.Union([
    t.String({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_female: t.Union([
    t.String({ description: 'The female depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_shiny_female: t.Union([
    t.String({
      description: 'The shiny female depiction of this Pokémon from the back in battle.',
    }),
    t.Null(),
  ]),
  other: t.Optional(PokemonSpritesOtherSchema),
  versions: t.Optional(
    t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    }),
  ),
})

export const PokemonStatSchema = t.Object({
  base_stat: t.Integer({ minimum: 1, maximum: 255, description: 'The base value of the stat.' }),
  effort: t.Integer({
    minimum: 0,
    maximum: 255,
    description: 'The effort points (EV) the Pokémon has in the stat.',
  }),
  stat: StatSummarySchema,
})

export const PokemonPastStatSchema = t.Object({
  generation: GenerationSummarySchema,
  stats: t.Array(PokemonStatSchema, {
    description: 'The stat the Pokémon had up to and including the listed generation.',
  }),
})

export const PokemonTypeSchema = t.Object({
  slot: t.Integer({
    minimum: 1,
    maximum: 2,
    description: "The order the Pokémon's types are listed in.",
  }),
  type: TypeSummarySchema,
})

export const PokemonPastTypeSchema = t.Object({
  generation: GenerationSummarySchema,
  types: t.Array(PokemonTypeSchema, {
    description: 'The types the referenced pokémon had up to and including the listed generation.',
  }),
})

export const PokemonDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  base_experience: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The base experience gained for defeating this Pokémon.',
      }),
      t.Null(),
    ]),
  ),
  height: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The height of this Pokémon in decimetres.',
      }),
      t.Null(),
    ]),
  ),
  is_default: t.Optional(
    t.Boolean({ description: 'Set for exactly one Pokémon used as the default for each species.' }),
  ),
  order: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 32767,
        description:
          'Order for sorting. Almost national order, except families are grouped together.',
      }),
      t.Null(),
    ]),
  ),
  weight: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: 'The weight of this Pokémon in hectograms.',
      }),
      t.Null(),
    ]),
  ),
  abilities: t.Readonly(
    t.Array(PokemonAbilitySchema, {
      description: 'A list of abilities this Pokémon could potentially have.',
      readOnly: true,
    }),
  ),
  past_abilities: t.Readonly(
    t.Array(PokemonPastAbilitySchema, {
      description: 'A list of details showing abilities this pokémon had in previous generations',
      readOnly: true,
    }),
  ),
  forms: t.Readonly(
    t.Array(PokemonFormSummarySchema, {
      description: 'A list of forms this Pokémon can take on.',
      readOnly: true,
    }),
  ),
  game_indices: t.Readonly(
    t.Array(PokemonGameIndexSchema, {
      description: 'A list of game indices relevent to Pokémon item by generation.',
      readOnly: true,
    }),
  ),
  held_items: t.Readonly(
    t.Array(PokemonHeldItemSummarySchema, {
      description: 'A list of items this Pokémon may be holding when encountered.',
      readOnly: true,
    }),
  ),
  location_area_encounters: t.Readonly(
    t.String({
      description:
        'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
      readOnly: true,
    }),
  ),
  moves: t.Readonly(
    t.Array(PokemonMoveSchema, {
      description:
        'A list of moves along with learn methods and level details pertaining to specific version groups.',
      readOnly: true,
    }),
  ),
  species: PokemonSpeciesSummarySchema,
  sprites: t.Readonly(PokemonSpritesSchema),
  cries: t.Readonly(PokemonCriesSchema),
  stats: t.Readonly(
    t.Array(PokemonStatSchema, {
      description: 'A list of base stat values for this Pokémon.',
      readOnly: true,
    }),
  ),
  past_stats: t.Readonly(
    t.Array(PokemonPastStatSchema, {
      description: 'A list of details showing stats this pokémon had in previous generations',
      readOnly: true,
    }),
  ),
  types: t.Readonly(
    t.Array(PokemonTypeSchema, {
      description: 'A list of details showing types this Pokémon has.',
      readOnly: true,
    }),
  ),
  past_types: t.Readonly(
    t.Array(PokemonPastTypeSchema, {
      description: 'A list of details showing types this pokémon had in previous generations',
      readOnly: true,
    }),
  ),
})

export const PokemonDexEntrySchema = t.Object({
  entry_number: t.Integer({
    maximum: 9007199254740991,
    description: 'The index number within the Pokédex.',
  }),
  pokedex: PokedexSummarySchema,
})

export const PokemonEncounterDetailResponseSchema = t.Object({
  chance: t.Integer({
    maximum: 9007199254740991,
    description: 'Percent chance that this encounter will occur.',
  }),
  condition_values: t.Array(EncounterConditionValueSummarySchema, {
    description: 'A list of condition values that must be in effect for this encounter to occur.',
  }),
  max_level: t.Integer({
    maximum: 9007199254740991,
    description: 'The highest level the Pokémon could be encountered at.',
  }),
  method: EncounterMethodSummarySchema,
  min_level: t.Integer({
    maximum: 9007199254740991,
    description: 'The lowest level the Pokémon could be encountered at.',
  }),
})

export const PokemonEncounterVersionDetailResponseSchema = t.Object({
  version: VersionSummarySchema,
  max_chance: t.Integer({
    maximum: 9007199254740991,
    description: 'The total percentage of all encounter potential.',
  }),
  encounter_details: t.Array(PokemonEncounterDetailResponseSchema, {
    description: 'A list of encounters and their specifics.',
  }),
})

export const PokemonEncounterResponseSchema = t.Object({
  location_area: LocationAreaSummarySchema,
  version_details: t.Array(PokemonEncounterVersionDetailResponseSchema, {
    description: 'A list of versions and encounters with the referenced Pokémon that might happen.',
  }),
})

export const PokemonFormSpritesSchema = t.Object({
  front_default: t.Union([
    t.String({ description: 'The default depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_shiny: t.Union([
    t.String({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_female: t.Union([
    t.String({ description: 'The female depiction of this Pokémon from the front in battle.' }),
    t.Null(),
  ]),
  front_shiny_female: t.Union([
    t.String({
      description: 'The shiny female depiction of this Pokémon from the front in battle.',
    }),
    t.Null(),
  ]),
  back_default: t.Union([
    t.String({ description: 'The default depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_shiny: t.Union([
    t.String({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_female: t.Union([
    t.String({ description: 'The female depiction of this Pokémon from the back in battle.' }),
    t.Null(),
  ]),
  back_shiny_female: t.Union([
    t.String({
      description: 'The shiny female depiction of this Pokémon from the back in battle.',
    }),
    t.Null(),
  ]),
  other: t.Optional(PokemonSpritesOtherSchema),
  versions: t.Optional(
    t.Record(t.String(), t.Record(t.String(), t.Unknown()), {
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    }),
  ),
})

export const PokemonFormNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonFormTypeSchema = t.Object({
  slot: t.Integer({
    minimum: 1,
    maximum: 2,
    description: "The order the Pokémon's types are listed in.",
  }),
  type: TypeSummarySchema,
})

export const PokemonFormTriggerConditionSchema = t.Object({
  trigger: t.String({ description: 'The trigger for this form change.' }),
  name: t.Optional(
    t.String({
      description:
        'The name of the required item, ability, or move. Only present for a resource-based trigger.',
    }),
  ),
  url: t.Optional(
    t.String({
      format: 'uri',
      description:
        'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
    }),
  ),
  base_form: t.Optional(PokemonFormSummarySchema),
})

export const PokemonFormFlavorTextSchema = t.Object({
  flavor_text: t.String({
    description:
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  }),
  language: LanguageSummarySchema,
  version: VersionSummarySchema,
})

export const PokemonFormDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 32767,
        description:
          'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
      }),
      t.Null(),
    ]),
  ),
  form_order: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description: "The order in which forms should be sorted within a species' forms.",
      }),
      t.Null(),
    ]),
  ),
  is_default: t.Optional(
    t.Boolean({ description: 'True for exactly one form used as the default for each Pokémon.' }),
  ),
  is_battle_only: t.Optional(
    t.Boolean({ description: 'Whether or not this form can only happen during battle.' }),
  ),
  is_mega: t.Optional(
    t.Boolean({ description: 'Whether or not this form requires mega evolution.' }),
  ),
  form_name: t.String({ maxLength: 30, description: 'The name of this form.' }),
  pokemon: PokemonSummarySchema,
  sprites: t.Readonly(PokemonFormSpritesSchema),
  version_group: VersionGroupSummarySchema,
  form_names: t.Readonly(
    t.Array(PokemonFormNameSchema, {
      description:
        'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(PokemonFormNameSchema, {
      description:
        'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
  ),
  types: t.Readonly(
    t.Array(PokemonFormTypeSchema, {
      description: 'A list of details showing types this Pokémon form has.',
      readOnly: true,
    }),
  ),
  trigger_conditions: t.Readonly(
    t.Array(PokemonFormTriggerConditionSchema, {
      description:
        'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(PokemonFormFlavorTextSchema, {
      description: 'The flavor text of this form listed in different languages and versions.',
      readOnly: true,
    }),
  ),
})

export const PokemonHabitatNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonHabitatDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  names: t.Readonly(
    t.Array(PokemonHabitatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that can be found in this habitat.',
      readOnly: true,
    }),
  ),
})

export const PokemonShapeAwesomeNameSchema = t.Object({
  awesome_name: t.String({
    maxLength: 30,
    description: 'The localized "scientific" name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonShapeNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonShapeDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  awesome_names: t.Readonly(
    t.Array(PokemonShapeAwesomeNameSchema, {
      description: 'The "scientific" name of this Pokémon shape listed in different languages.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(PokemonShapeNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokemon_species: t.Readonly(
    t.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that have this shape.',
      readOnly: true,
    }),
  ),
})

export const PokemonSpeciesDescriptionSchema = t.Object({
  description: t.Optional(
    t.String({
      maxLength: 2000,
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema,
})

export const PokemonSpeciesNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const PokemonSpeciesPalParkEncounterSchema = t.Object({
  base_score: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 32767,
        description:
          'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
      }),
      t.Null(),
    ]),
  ),
  rate: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'The base rate for encountering the referenced Pokémon in this pal park area.',
  }),
  area: PalParkAreaSummarySchema,
})

export const PokemonSpeciesFlavorTextSchema = t.Object({
  flavor_text: t.String({
    description:
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  }),
  language: LanguageSummarySchema,
  version: VersionSummarySchema,
})

export const PokemonSpeciesGenusSchema = t.Object({
  genus: t.String({
    maxLength: 30,
    description: 'The localized genus for the referenced Pokémon species',
  }),
  language: LanguageSummarySchema,
})

export const PokemonSpeciesVarietySchema = t.Object({
  is_default: t.Boolean({ description: 'Whether this variety is the default variety.' }),
  pokemon: PokemonSummarySchema,
})

export const PokemonSpeciesDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 32767,
        description:
          'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
      }),
      t.Null(),
    ]),
  ),
  gender_rate: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 8,
        description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
      }),
      t.Null(),
    ]),
  ),
  capture_rate: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          'The base capture rate; up to 255. The higher the number, the easier the catch.',
      }),
      t.Null(),
    ]),
  ),
  base_happiness: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
      }),
      t.Null(),
    ]),
  ),
  is_baby: t.Optional(t.Boolean({ description: 'Whether or not this is a baby Pokémon.' })),
  is_legendary: t.Optional(
    t.Boolean({ description: 'Whether or not this is a legendary Pokémon.' }),
  ),
  is_mythical: t.Optional(t.Boolean({ description: 'Whether or not this is a mythical Pokémon.' })),
  hatch_counter: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 255,
        description:
          "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
      }),
      t.Null(),
    ]),
  ),
  has_gender_differences: t.Optional(
    t.Boolean({ description: 'Whether or not this Pokémon has visual gender differences.' }),
  ),
  forms_switchable: t.Optional(
    t.Boolean({
      description: 'Whether or not this Pokémon has multiple forms and can switch between them.',
    }),
  ),
  growth_rate: GrowthRateSummarySchema,
  pokedex_numbers: t.Readonly(
    t.Array(PokemonDexEntrySchema, {
      description:
        'A list of Pokedexes and the indexes reserved within them for this Pokémon species.',
      readOnly: true,
    }),
  ),
  egg_groups: t.Readonly(
    t.Array(EggGroupSummarySchema, {
      description: 'A list of egg groups this Pokémon species is a member of.',
      readOnly: true,
    }),
  ),
  color: PokemonColorSummarySchema,
  shape: PokemonShapeSummarySchema,
  evolves_from_species: t.Union([PokemonSpeciesSummarySchema, t.Null()], {
    description: 'The Pokémon species that evolves into this Pokemon_species.',
  }),
  evolution_chain: EvolutionChainSummarySchema,
  habitat: t.Union([PokemonHabitatSummarySchema, t.Null()], {
    description: 'The habitat this Pokémon species can be encountered in.',
  }),
  generation: GenerationSummarySchema,
  names: t.Readonly(
    t.Array(PokemonSpeciesNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pal_park_encounters: t.Readonly(
    t.Array(PokemonSpeciesPalParkEncounterSchema, {
      description: 'A list of encounters that can be had with this Pokémon species in pal park.',
      readOnly: true,
    }),
  ),
  form_descriptions: t.Readonly(
    t.Array(PokemonSpeciesDescriptionSchema, {
      description: 'Descriptions of different forms Pokémon take on within the Pokémon species.',
      readOnly: true,
    }),
  ),
  flavor_text_entries: t.Readonly(
    t.Array(PokemonSpeciesFlavorTextSchema, {
      description: 'A list of flavor text entries for this Pokémon species.',
      readOnly: true,
    }),
  ),
  genera: t.Readonly(
    t.Array(PokemonSpeciesGenusSchema, {
      description: 'The genus of this Pokémon species listed in multiple languages.',
      readOnly: true,
    }),
  ),
  varieties: t.Readonly(
    t.Array(PokemonSpeciesVarietySchema, {
      description: 'A list of the Pokémon that exist within this Pokémon species.',
      readOnly: true,
    }),
  ),
})

export const RegionNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const RegionDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  locations: t.Readonly(
    t.Array(LocationSummarySchema, {
      description: 'A list of locations that can be found in this region.',
      readOnly: true,
    }),
  ),
  main_generation: t.Readonly(
    t.Union([GenerationSummarySchema, t.Null()], {
      description: 'The generation this region was introduced in.',
      readOnly: true,
    }),
  ),
  names: t.Readonly(
    t.Array(RegionNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
  pokedexes: t.Readonly(
    t.Array(PokedexSummarySchema, {
      description: 'A list of pokédexes that catalogue Pokémon in this region.',
      readOnly: true,
    }),
  ),
  version_groups: t.Readonly(
    t.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups where this region can be visited.',
      readOnly: true,
    }),
  ),
})

export const StatAffectingMovesSchema = t.Object({
  increase: t.Array(MoveStatChangeSchema, {
    description: 'A list of moves and how they change the referenced stat.',
  }),
  decrease: t.Array(MoveStatChangeSchema, {
    description: 'A list of moves and how they change the referenced stat.',
  }),
})

export const StatAffectingNaturesSchema = t.Object({
  increase: t.Array(NatureSummarySchema, {
    description: 'A list of natures and how they change the referenced stat.',
  }),
  decrease: t.Array(NatureSummarySchema, {
    description: 'A list of nature sand how they change the referenced stat.',
  }),
})

export const StatNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const StatDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  game_index: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'ID the games use for this stat.',
  }),
  is_battle_only: t.Optional(
    t.Boolean({ description: 'Whether this stat only exists within a battle.' }),
  ),
  affecting_moves: t.Readonly(StatAffectingMovesSchema),
  affecting_natures: t.Readonly(StatAffectingNaturesSchema),
  affecting_items: t.Readonly(
    t.Array(ItemSummarySchema, {
      description: 'Items that affect this stat, such as vitamins and battle items.',
      readOnly: true,
    }),
  ),
  characteristics: t.Readonly(
    t.Array(CharacteristicSummarySchema, {
      description:
        'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
      readOnly: true,
    }),
  ),
  move_damage_class: t.Union([MoveDamageClassSummarySchema, t.Null()], {
    description: 'The class of damage this stat is directly related to.',
  }),
  names: t.Readonly(
    t.Array(StatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  ),
})

export const SuperContestEffectFlavorTextSchema = t.Object({
  flavor_text: t.String({
    maxLength: 500,
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const SuperContestEffectDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  appeal: t.Integer({
    minimum: 0,
    maximum: 32767,
    description: 'The level of appeal this super contest effect has.',
  }),
  flavor_text_entries: t.Readonly(
    t.Array(SuperContestEffectFlavorTextSchema, {
      description: 'The flavor text of this super contest effect listed in different languages.',
      readOnly: true,
    }),
  ),
  moves: t.Readonly(
    t.Array(MoveSummarySchema, {
      description: 'A list of moves that have the effect when used in super contests.',
      readOnly: true,
    }),
  ),
})

export const TypeRelationshipsSchema = t.Object({
  no_damage_to: t.Array(TypeSummarySchema, {
    description: 'A list of types this type has no effect on.',
  }),
  half_damage_to: t.Array(TypeSummarySchema, {
    description: 'A list of types this type is not very effect against.',
  }),
  double_damage_to: t.Array(TypeSummarySchema, {
    description: 'A list of types this type is very effect against.',
  }),
  no_damage_from: t.Array(TypeSummarySchema, {
    description: 'A list of types that have no effect on this type.',
  }),
  half_damage_from: t.Array(TypeSummarySchema, {
    description: 'A list of types that are not very effective against this type.',
  }),
  double_damage_from: t.Array(TypeSummarySchema, {
    description: 'A list of types that are very effective against this type.',
  }),
})

export const TypePastRelationshipsSchema = t.Object({
  generation: GenerationSummarySchema,
  damage_relations: TypeRelationshipsSchema,
})

export const TypeGameIndexSchema = t.Object({
  game_index: t.Integer({
    minimum: 0,
    maximum: 2147483647,
    description: 'The internal id of an API resource within game data.',
  }),
  generation: GenerationSummarySchema,
})

export const TypeNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const TypePokemonSchema = t.Object({
  slot: t.Integer({
    minimum: 1,
    maximum: 2,
    description: "The order the Pokémon's types are listed in.",
  }),
  pokemon: PokemonSummarySchema,
})

export const TypeGameSpriteSchema = t.Object({
  name_icon: t.Optional(
    t.Union([
      t.String({
        description:
          'The URL of the icon displaying the type name in this game, or null if unavailable.',
      }),
      t.Null(),
    ]),
  ),
  symbol_icon: t.Optional(
    t.Union([
      t.String({
        description: 'The URL of the type symbol icon in this game, or null if unavailable.',
      }),
      t.Null(),
    ]),
  ),
})

export const TypeDetailSchema = t.Object(
  {
    id: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The identifier for this resource.',
        readOnly: true,
      }),
    ),
    name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
    damage_relations: t.Readonly(TypeRelationshipsSchema),
    past_damage_relations: t.Readonly(
      t.Array(TypePastRelationshipsSchema, {
        description:
          'A list of details of how effective this type was toward others and vice versa in previous generations',
        readOnly: true,
      }),
    ),
    game_indices: t.Readonly(
      t.Array(TypeGameIndexSchema, {
        description: 'A list of game indices relevent to this item by generation.',
        readOnly: true,
      }),
    ),
    generation: GenerationSummarySchema,
    move_damage_class: t.Union([MoveDamageClassSummarySchema, t.Null()], {
      description: 'The class of damage inflicted by this type.',
    }),
    names: t.Readonly(
      t.Array(TypeNameSchema, {
        description: 'The name of this resource listed in different languages.',
        readOnly: true,
      }),
    ),
    pokemon: t.Readonly(
      t.Array(TypePokemonSchema, {
        description: 'A list of details of Pokémon that have this type.',
        readOnly: true,
      }),
    ),
    moves: t.Readonly(
      t.Array(MoveSummarySchema, {
        description: 'A list of moves that have this type.',
        readOnly: true,
      }),
    ),
    sprites: t.Readonly(
      t.Record(t.String(), t.Record(t.String(), TypeGameSpriteSchema), {
        description:
          'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
        readOnly: true,
      }),
    ),
  },
  { description: 'Serializer for the Type resource' },
)

export const VersionNameSchema = t.Object({
  name: t.String({
    maxLength: 200,
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema,
})

export const VersionDetailSchema = t.Object(
  {
    id: t.Readonly(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The identifier for this resource.',
        readOnly: true,
      }),
    ),
    name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: t.Readonly(
      t.Array(VersionNameSchema, {
        description: 'The name of this resource listed in different languages.',
        readOnly: true,
      }),
    ),
    version_group: VersionGroupSummarySchema,
  },
  {
    description:
      "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
  },
)

export const VersionGroupDetailSchema = t.Object({
  id: t.Readonly(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The identifier for this resource.',
      readOnly: true,
    }),
  ),
  name: t.String({ maxLength: 200, description: 'The name for this resource.' }),
  order: t.Optional(
    t.Union([
      t.Integer({
        minimum: -1,
        maximum: 32767,
        description:
          'Order for sorting. Almost by date of release, except similar versions are grouped together.',
      }),
      t.Null(),
    ]),
  ),
  generation: GenerationSummarySchema,
  move_learn_methods: t.Readonly(
    t.Array(MoveLearnMethodSummarySchema, {
      description: 'A list of methods in which Pokémon can learn moves in this version group.',
      readOnly: true,
    }),
  ),
  pokedexes: t.Readonly(
    t.Array(PokedexSummarySchema, {
      description: 'A list of Pokédexes introduces in this version group.',
      readOnly: true,
    }),
  ),
  regions: t.Readonly(
    t.Array(RegionSummarySchema, {
      description: 'A list of regions that can be visited in this version group.',
      readOnly: true,
    }),
  ),
  versions: t.Readonly(
    t.Array(VersionSummarySchema, {
      description: 'The versions this version group owns.',
      readOnly: true,
    }),
  ),
})
