import { Type, type Static } from 'typebox'

export const VersionGroupSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'VersionGroupSummary' },
)

export type VersionGroupSummary = Static<typeof VersionGroupSummarySchema>

export const LanguageSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'LanguageSummary' },
)

export type LanguageSummary = Static<typeof LanguageSummarySchema>

export const AbilityChangeEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'AbilityChangeEffectText' },
)

export type AbilityChangeEffectText = Static<typeof AbilityChangeEffectTextSchema>

export const AbilityChangeSchema = Type.Object(
  {
    version_group: VersionGroupSummarySchema,
    effect_entries: Type.Array(AbilityChangeEffectTextSchema, {
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'AbilityChange' },
)

export type AbilityChange = Static<typeof AbilityChangeSchema>

export const GenerationSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'GenerationSummary' },
)

export type GenerationSummary = Static<typeof GenerationSummarySchema>

export const AbilityNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'AbilityName' },
)

export type AbilityName = Static<typeof AbilityNameSchema>

export const AbilityEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    short_effect: Type.String({
      maxLength: 300,
      description: 'The localized effect text in brief.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'AbilityEffectText' },
)

export type AbilityEffectText = Static<typeof AbilityEffectTextSchema>

export const AbilityFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
    version_group: VersionGroupSummarySchema,
  },
  { ref: 'AbilityFlavorText' },
)

export type AbilityFlavorText = Static<typeof AbilityFlavorTextSchema>

export const PokemonSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonSummary' },
)

export type PokemonSummary = Static<typeof PokemonSummarySchema>

export const AbilityPokemonDetailSchema = Type.Object(
  {
    is_hidden: Type.Optional(
      Type.Boolean({
        description: 'Whether or not this a hidden ability for the referenced Pokémon.',
      }),
    ),
    slot: Type.Integer({
      minimum: 1,
      maximum: 3,
      description:
        "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
    }),
    pokemon: PokemonSummarySchema,
  },
  { ref: 'AbilityPokemonDetail' },
)

export type AbilityPokemonDetail = Static<typeof AbilityPokemonDetailSchema>

export const AbilityDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    is_main_series: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this ability originated in the main series of the video games.',
      }),
    ),
    generation: GenerationSummarySchema,
    names: Type.Array(AbilityNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    effect_entries: Type.Array(AbilityEffectTextSchema, {
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
    effect_changes: Type.Array(AbilityChangeSchema, {
      description: 'The list of previous effects this ability has had across version groups.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(AbilityFlavorTextSchema, {
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
    pokemon: Type.Array(AbilityPokemonDetailSchema, {
      description: 'A list of Pokémon that could potentially have this ability.',
      readOnly: true,
    }),
  },
  { ref: 'AbilityDetail' },
)

export type AbilityDetail = Static<typeof AbilityDetailSchema>

export const AbilitySummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'AbilitySummary' },
)

export type AbilitySummary = Static<typeof AbilitySummarySchema>

export const BerryFirmnessSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'BerryFirmnessSummary' },
)

export type BerryFirmnessSummary = Static<typeof BerryFirmnessSummarySchema>

export const BerryFlavorSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'BerryFlavorSummary' },
)

export type BerryFlavorSummary = Static<typeof BerryFlavorSummarySchema>

export const BerryFlavorMapSchema = Type.Object(
  {
    potency: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'How powerful the referenced flavor is for this berry.',
    }),
    flavor: BerryFlavorSummarySchema,
  },
  { ref: 'BerryFlavorMap' },
)

export type BerryFlavorMap = Static<typeof BerryFlavorMapSchema>

export const ItemSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ItemSummary' },
)

export type ItemSummary = Static<typeof ItemSummarySchema>

export const TypeSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'TypeSummary' },
)

export type TypeSummary = Static<typeof TypeSummarySchema>

export const BerryDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    growth_time: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
        }),
        Type.Null(),
      ]),
    ),
    max_harvest: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 15,
          description:
            'The maximum number of these berries that can grow on one tree in Generation IV.',
        }),
        Type.Null(),
      ]),
    ),
    natural_gift_power: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The power of the move "Natural Gift" when used with this Berry.',
        }),
        Type.Null(),
      ]),
    ),
    size: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The size of this Berry, in millimeters.',
        }),
        Type.Null(),
      ]),
    ),
    smoothness: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 20,
          maximum: 60,
          description: 'The smoothness of this Berry, used in making Pokéblocks or Poffins.',
        }),
        Type.Null(),
      ]),
    ),
    soil_dryness: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 4,
          maximum: 35,
          description:
            'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
        }),
        Type.Null(),
      ]),
    ),
    firmness: Type.Union([BerryFirmnessSummarySchema, Type.Null()], {
      description: 'The firmness of this berry, used in making Pokéblocks or Poffins.',
    }),
    flavors: Type.Array(BerryFlavorMapSchema, {
      description:
        'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
      readOnly: true,
    }),
    item: ItemSummarySchema,
    natural_gift_type: Type.Union([TypeSummarySchema, Type.Null()], {
      description: 'The type inherited by "Natural Gift" when used with this Berry.',
    }),
  },
  { ref: 'BerryDetail' },
)

export type BerryDetail = Static<typeof BerryDetailSchema>

export const BerrySummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'BerrySummary' },
)

export type BerrySummary = Static<typeof BerrySummarySchema>

export const BerryFirmnessNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'BerryFirmnessName' },
)

export type BerryFirmnessName = Static<typeof BerryFirmnessNameSchema>

export const BerryFirmnessDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    berries: Type.Array(BerrySummarySchema, {
      description: 'A list of the berries with this firmness.',
      readOnly: true,
    }),
    names: Type.Array(BerryFirmnessNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'BerryFirmnessDetail' },
)

export type BerryFirmnessDetail = Static<typeof BerryFirmnessDetailSchema>

export const BerryFlavorBerryMapSchema = Type.Object(
  {
    potency: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'How powerful the referenced flavor is for this berry.',
    }),
    berry: BerrySummarySchema,
  },
  { ref: 'BerryFlavorBerryMap' },
)

export type BerryFlavorBerryMap = Static<typeof BerryFlavorBerryMapSchema>

export const ContestTypeSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ContestTypeSummary' },
)

export type ContestTypeSummary = Static<typeof ContestTypeSummarySchema>

export const BerryFlavorNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'BerryFlavorName' },
)

export type BerryFlavorName = Static<typeof BerryFlavorNameSchema>

export const BerryFlavorDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    berries: Type.Array(BerryFlavorBerryMapSchema, {
      description: 'A list of the berries with this flavor.',
      readOnly: true,
    }),
    contest_type: ContestTypeSummarySchema,
    names: Type.Array(BerryFlavorNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'BerryFlavorDetail' },
)

export type BerryFlavorDetail = Static<typeof BerryFlavorDetailSchema>

export const CharacteristicDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'CharacteristicDescription' },
)

export type CharacteristicDescription = Static<typeof CharacteristicDescriptionSchema>

export const StatSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'StatSummary' },
)

export type StatSummary = Static<typeof StatSummarySchema>

export const CharacteristicDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    gene_modulo: Type.Integer({
      description: 'The remainder of the highest stat/IV divided by 5.',
    }),
    possible_values: Type.Array(Type.Integer(), {
      description:
        'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
      readOnly: true,
    }),
    highest_stat: StatSummarySchema,
    descriptions: Type.Array(CharacteristicDescriptionSchema, {
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'CharacteristicDetail' },
)

export type CharacteristicDetail = Static<typeof CharacteristicDetailSchema>

export const CharacteristicSummarySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'CharacteristicSummary' },
)

export type CharacteristicSummary = Static<typeof CharacteristicSummarySchema>

export const ContestEffectEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ContestEffectEffectText' },
)

export type ContestEffectEffectText = Static<typeof ContestEffectEffectTextSchema>

export const ContestEffectFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      maxLength: 500,
      description: 'The localized flavor text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ContestEffectFlavorText' },
)

export type ContestEffectFlavorText = Static<typeof ContestEffectFlavorTextSchema>

export const ContestEffectDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    appeal: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'The base number of hearts the user of this move gets.',
    }),
    jam: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: "The base number of hearts the user's opponent loses.",
    }),
    effect_entries: Type.Array(ContestEffectEffectTextSchema, {
      description: 'The result of this contest effect listed in different languages.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(ContestEffectFlavorTextSchema, {
      description: 'The flavor text of this contest effect listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'ContestEffectDetail' },
)

export type ContestEffectDetail = Static<typeof ContestEffectDetailSchema>

export const ContestEffectSummarySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ContestEffectSummary' },
)

export type ContestEffectSummary = Static<typeof ContestEffectSummarySchema>

export const ContestTypeNameSchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name for this contest.' }),
    color: Type.String({
      maxLength: 10,
      description: "The color associated with this contest's name.",
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ContestTypeName' },
)

export type ContestTypeName = Static<typeof ContestTypeNameSchema>

export const ContestTypeDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    berry_flavor: BerryFlavorSummarySchema,
    names: Type.Array(ContestTypeNameSchema, {
      description: 'The name of this contest type listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'ContestTypeDetail' },
)

export type ContestTypeDetail = Static<typeof ContestTypeDetailSchema>

export const CurrencyNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'CurrencyName' },
)

export type CurrencyName = Static<typeof CurrencyNameSchema>

export const CurrencyDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(CurrencyNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'CurrencyDetail' },
)

export type CurrencyDetail = Static<typeof CurrencyDetailSchema>

export const CurrencySummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'CurrencySummary' },
)

export type CurrencySummary = Static<typeof CurrencySummarySchema>

export const EggGroupNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EggGroupName' },
)

export type EggGroupName = Static<typeof EggGroupNameSchema>

export const PokemonSpeciesSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonSpeciesSummary' },
)

export type PokemonSpeciesSummary = Static<typeof PokemonSpeciesSummarySchema>

export const EggGroupDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(EggGroupNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of all Pokémon species that are members of this egg group.',
      readOnly: true,
    }),
  },
  { ref: 'EggGroupDetail' },
)

export type EggGroupDetail = Static<typeof EggGroupDetailSchema>

export const EggGroupSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EggGroupSummary' },
)

export type EggGroupSummary = Static<typeof EggGroupSummarySchema>

export const EncounterConditionValueSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterConditionValueSummary' },
)

export type EncounterConditionValueSummary = Static<typeof EncounterConditionValueSummarySchema>

export const EncounterConditionNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EncounterConditionName' },
)

export type EncounterConditionName = Static<typeof EncounterConditionNameSchema>

export const EncounterConditionDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    values: Type.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of possible values for this encounter condition.',
      readOnly: true,
    }),
    names: Type.Array(EncounterConditionNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterConditionDetail' },
)

export type EncounterConditionDetail = Static<typeof EncounterConditionDetailSchema>

export const EncounterConditionSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterConditionSummary' },
)

export type EncounterConditionSummary = Static<typeof EncounterConditionSummarySchema>

export const EncounterConditionValueNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EncounterConditionValueName' },
)

export type EncounterConditionValueName = Static<typeof EncounterConditionValueNameSchema>

export const EncounterConditionValueDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    condition: EncounterConditionSummarySchema,
    names: Type.Array(EncounterConditionValueNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterConditionValueDetail' },
)

export type EncounterConditionValueDetail = Static<typeof EncounterConditionValueDetailSchema>

export const EncounterMethodNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EncounterMethodName' },
)

export type EncounterMethodName = Static<typeof EncounterMethodNameSchema>

export const EncounterMethodDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: -1, maximum: 32767, description: 'A good value for sorting.' }),
        Type.Null(),
      ]),
    ),
    names: Type.Array(EncounterMethodNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterMethodDetail' },
)

export type EncounterMethodDetail = Static<typeof EncounterMethodDetailSchema>

export const EncounterMethodSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EncounterMethodSummary' },
)

export type EncounterMethodSummary = Static<typeof EncounterMethodSummarySchema>

export const EncounterPokemonDetailSchema = Type.Object(
  {
    min_perfect_ivs: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 6,
          description: 'The minimum number of perfect IVs, or null if unspecified.',
        }),
        Type.Null(),
      ]),
    ),
    always_shiny: Type.Optional(
      Type.Boolean({ description: 'Whether the encountered Pokémon is always shiny.' }),
    ),
    never_shiny: Type.Optional(
      Type.Boolean({ description: 'Whether the encountered Pokémon can never be shiny.' }),
    ),
    is_alpha: Type.Optional(
      Type.Boolean({ description: 'Whether the encountered Pokémon is an alpha Pokémon.' }),
    ),
  },
  { ref: 'EncounterPokemonDetail' },
)

export type EncounterPokemonDetail = Static<typeof EncounterPokemonDetailSchema>

export const EvolutionTriggerSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EvolutionTriggerSummary' },
)

export type EvolutionTriggerSummary = Static<typeof EvolutionTriggerSummarySchema>

export const MoveSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveSummary' },
)

export type MoveSummary = Static<typeof MoveSummarySchema>

export const LocationSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'LocationSummary' },
)

export type LocationSummary = Static<typeof LocationSummarySchema>

export const RegionSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'RegionSummary' },
)

export type RegionSummary = Static<typeof RegionSummarySchema>

export const PokemonFormSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonFormSummary' },
)

export type PokemonFormSummary = Static<typeof PokemonFormSummarySchema>

export const NatureSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'NatureSummary' },
)

export type NatureSummary = Static<typeof NatureSummarySchema>

export const EvolutionVariableSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EvolutionVariableSummary' },
)

export type EvolutionVariableSummary = Static<typeof EvolutionVariableSummarySchema>

export const EvolutionConditionExpressionSchema = Type.Object(
  {
    expression: Type.String({
      description:
        "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
    }),
    percentage_chance: Type.Union([
      Type.Number({ description: 'Percentage chance of evolution under this condition (0-100)' }),
      Type.Null(),
    ]),
    variables: Type.Array(EvolutionVariableSummarySchema, {
      description: 'Evolution variables referenced in the expression',
    }),
  },
  { ref: 'EvolutionConditionExpression' },
)

export type EvolutionConditionExpression = Static<typeof EvolutionConditionExpressionSchema>

export const PokemonEvolutionSchema = Type.Object(
  {
    version_group: VersionGroupSummarySchema,
    is_default: Type.Optional(
      Type.Boolean({
        description:
          "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
      }),
    ),
    item: Type.Union([ItemSummarySchema, Type.Null()], {
      description: 'The item required to cause evolution this into Pokémon species.',
    }),
    trigger: EvolutionTriggerSummarySchema,
    gender: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    held_item: Type.Union([ItemSummarySchema, Type.Null()], {
      description:
        'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
    }),
    known_move: Type.Union([MoveSummarySchema, Type.Null()], {
      description:
        'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
    known_move_type: Type.Union([TypeSummarySchema, Type.Null()], {
      description:
        'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
    location: Type.Union([LocationSummarySchema, Type.Null()], {
      description: 'The location the evolution must be triggered at.',
    }),
    min_level: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 1,
          maximum: 100,
          description:
            'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    min_happiness: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    min_beauty: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    min_affection: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    near_special_rock: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
      }),
    ),
    needs_multiplayer: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
      }),
    ),
    needs_overworld_rain: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
      }),
    ),
    party_species: Type.Union([PokemonSpeciesSummarySchema, Type.Null()], {
      description:
        'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
    }),
    party_type: Type.Union([TypeSummarySchema, Type.Null()], {
      description:
        'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
    }),
    relative_physical_stats: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 1,
          description:
            "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
        }),
        Type.Null(),
      ]),
    ),
    time_of_day: Type.Optional(
      Type.String({ maxLength: 10, description: 'The required time of day. Day or night.' }),
    ),
    trade_species: Type.Union([PokemonSpeciesSummarySchema, Type.Null()], {
      description: 'Pokémon species for which this one must be traded.',
    }),
    turn_upside_down: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
      }),
    ),
    region: Type.Union([RegionSummarySchema, Type.Null()], {
      description: 'The required region in which this evolution can occur.',
    }),
    required_pokemon_form: Type.Union([PokemonFormSummarySchema, Type.Null()], {
      description: 'The Pokémon form required before evolving, or null if unrestricted.',
    }),
    evolved_pokemon_form: Type.Union([PokemonFormSummarySchema, Type.Null()], {
      description: 'The Pokémon form produced by this evolution, or null if unspecified.',
    }),
    used_move: Type.Union([MoveSummarySchema, Type.Null()], {
      description:
        'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
    min_move_count: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    min_steps: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    min_damage_taken: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
        }),
        Type.Null(),
      ]),
    ),
    allowed_natures: Type.Union([
      Type.Array(NatureSummarySchema, {
        description: 'The natures that allow this evolution, or null if unrestricted.',
        readOnly: true,
      }),
      Type.Null(),
    ]),
    condition_expression: Type.Union([EvolutionConditionExpressionSchema, Type.Null()], {
      description:
        'An additional evolution condition expressed in reverse Polish notation, or null if none.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonEvolution' },
)

export type PokemonEvolution = Static<typeof PokemonEvolutionSchema>

export const EvolutionChainLinkSchema = Type.Cyclic(
  {
    EvolutionChainLinkSchema: Type.Object({
      is_baby: Type.Boolean({
        description:
          'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
      }),
      species: PokemonSpeciesSummarySchema,
      evolution_details: Type.Array(PokemonEvolutionSchema, {
        description:
          'All details regarding the specific details of the referenced Pokémon species evolution.',
      }),
      evolves_to: Type.Array(Type.Ref('EvolutionChainLinkSchema'), {
        description: 'A List of chain objects.',
        readOnly: true,
      }),
    }),
  },
  'EvolutionChainLinkSchema',
  { ref: 'EvolutionChainLink' },
)

export type EvolutionChainLink = Static<typeof EvolutionChainLinkSchema>

export const EvolutionChainDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    baby_trigger_item: Type.Union([ItemSummarySchema, Type.Null()], {
      description:
        'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
    }),
    chain: EvolutionChainLinkSchema,
  },
  { ref: 'EvolutionChainDetail' },
)

export type EvolutionChainDetail = Static<typeof EvolutionChainDetailSchema>

export const EvolutionChainSummarySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'EvolutionChainSummary' },
)

export type EvolutionChainSummary = Static<typeof EvolutionChainSummarySchema>

export const EvolutionTriggerNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EvolutionTriggerName' },
)

export type EvolutionTriggerName = Static<typeof EvolutionTriggerNameSchema>

export const EvolutionTriggerDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(EvolutionTriggerNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of pokemon species that result from this evolution trigger.',
      readOnly: true,
    }),
  },
  { ref: 'EvolutionTriggerDetail' },
)

export type EvolutionTriggerDetail = Static<typeof EvolutionTriggerDetailSchema>

export const EvolutionVariableDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'EvolutionVariableDescription' },
)

export type EvolutionVariableDescription = Static<typeof EvolutionVariableDescriptionSchema>

export const EvolutionVariableNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'EvolutionVariableName' },
)

export type EvolutionVariableName = Static<typeof EvolutionVariableNameSchema>

export const EvolutionVariableDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    symbol: Type.String({
      maxLength: 10,
      description: 'The symbol used for this variable in evolution condition expressions.',
    }),
    data_type: Type.Optional(
      Type.String({ maxLength: 20, description: 'The data type of this variable.' }),
    ),
    source: Type.Optional(
      Type.String({ maxLength: 20, description: 'The source of the variable value.' }),
    ),
    version_group: VersionGroupSummarySchema,
    names: Type.Array(EvolutionVariableNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    descriptions: Type.Array(EvolutionVariableDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'EvolutionVariableDetail' },
)

export type EvolutionVariableDetail = Static<typeof EvolutionVariableDetailSchema>

export const ExperienceSchema = Type.Object(
  {
    level: Type.Integer({ minimum: 1, maximum: 100, description: 'The level gained.' }),
    experience: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The amount of experience required to reach the referenced level.',
    }),
  },
  { ref: 'Experience' },
)

export type Experience = Static<typeof ExperienceSchema>

export const GenderPokemonSpeciesSchema = Type.Object(
  {
    rate: Type.Integer({
      description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
    }),
    pokemon_species: PokemonSpeciesSummarySchema,
  },
  { ref: 'GenderPokemonSpecies' },
)

export type GenderPokemonSpecies = Static<typeof GenderPokemonSpeciesSchema>

export const GenderDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    pokemon_species_details: Type.Array(GenderPokemonSpeciesSchema, {
      description:
        'A list of Pokémon species that can be this gender and how likely it is that they will be.',
      readOnly: true,
    }),
    required_for_evolution: Type.Array(PokemonSpeciesSummarySchema, {
      description:
        'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
      readOnly: true,
    }),
  },
  { ref: 'GenderDetail' },
)

export type GenderDetail = Static<typeof GenderDetailSchema>

export const GenderSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'GenderSummary' },
)

export type GenderSummary = Static<typeof GenderSummarySchema>

export const GenerationNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'GenerationName' },
)

export type GenerationName = Static<typeof GenerationNameSchema>

export const GenerationDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    abilities: Type.Array(AbilitySummarySchema, {
      description: 'A list of abilities that were introduced in this generation.',
      readOnly: true,
    }),
    main_region: RegionSummarySchema,
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that were introduced in this generation.',
      readOnly: true,
    }),
    names: Type.Array(GenerationNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of Pokémon species that were introduced in this generation.',
      readOnly: true,
    }),
    types: Type.Array(TypeSummarySchema, {
      description: 'A list of types that were introduced in this generation.',
      readOnly: true,
    }),
    version_groups: Type.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups that were introduced in this generation.',
      readOnly: true,
    }),
  },
  { ref: 'GenerationDetail' },
)

export type GenerationDetail = Static<typeof GenerationDetailSchema>

export const GrowthRateDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'GrowthRateDescription' },
)

export type GrowthRateDescription = Static<typeof GrowthRateDescriptionSchema>

export const GrowthRateDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    formula: Type.String({
      maxLength: 500,
      description:
        'The formula used to calculate the rate at which the Pokémon species gains level.',
    }),
    descriptions: Type.Array(GrowthRateDescriptionSchema, {
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
    levels: Type.Array(ExperienceSchema, {
      description:
        'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of Pokémon species that gain levels at this growth rate.',
      readOnly: true,
    }),
  },
  { ref: 'GrowthRateDetail' },
)

export type GrowthRateDetail = Static<typeof GrowthRateDetailSchema>

export const GrowthRateSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'GrowthRateSummary' },
)

export type GrowthRateSummary = Static<typeof GrowthRateSummarySchema>

export const ItemAttributeDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemAttributeDescription' },
)

export type ItemAttributeDescription = Static<typeof ItemAttributeDescriptionSchema>

export const ItemAttributeNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemAttributeName' },
)

export type ItemAttributeName = Static<typeof ItemAttributeNameSchema>

export const ItemAttributeDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    descriptions: Type.Array(ItemAttributeDescriptionSchema, {
      description: 'The description of this item attribute listed in different languages.',
      readOnly: true,
    }),
    items: Type.Array(ItemSummarySchema, {
      description: 'A list of items that have this attribute.',
      readOnly: true,
    }),
    names: Type.Array(ItemAttributeNameSchema, {
      description: 'The name of this item attribute listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'ItemAttributeDetail' },
)

export type ItemAttributeDetail = Static<typeof ItemAttributeDetailSchema>

export const ItemAttributeSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ItemAttributeSummary' },
)

export type ItemAttributeSummary = Static<typeof ItemAttributeSummarySchema>

export const ItemCategoryNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemCategoryName' },
)

export type ItemCategoryName = Static<typeof ItemCategoryNameSchema>

export const ItemPocketSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ItemPocketSummary' },
)

export type ItemPocketSummary = Static<typeof ItemPocketSummarySchema>

export const ItemCategoryDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    items: Type.Array(ItemSummarySchema, {
      description: 'A list of items that are a part of this category.',
      readOnly: true,
    }),
    names: Type.Array(ItemCategoryNameSchema, {
      description: 'The name of this item category listed in different languages.',
      readOnly: true,
    }),
    pocket: ItemPocketSummarySchema,
  },
  { ref: 'ItemCategoryDetail' },
)

export type ItemCategoryDetail = Static<typeof ItemCategoryDetailSchema>

export const ItemCategorySummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ItemCategorySummary' },
)

export type ItemCategorySummary = Static<typeof ItemCategorySummarySchema>

export const ItemFlingEffectSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'ItemFlingEffectSummary' },
)

export type ItemFlingEffectSummary = Static<typeof ItemFlingEffectSummarySchema>

export const ItemEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    short_effect: Type.String({
      maxLength: 300,
      description: 'The localized effect text in brief.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemEffectText' },
)

export type ItemEffectText = Static<typeof ItemEffectTextSchema>

export const ItemFlavorTextSchema = Type.Object(
  {
    text: Type.String({
      description: 'The localized flavor text for an API resource in a specific language.',
    }),
    version_group: VersionGroupSummarySchema,
    language: LanguageSummarySchema,
  },
  { ref: 'ItemFlavorText' },
)

export type ItemFlavorText = Static<typeof ItemFlavorTextSchema>

export const ItemGameIndexSchema = Type.Object(
  {
    game_index: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The internal id of an API resource within game data.',
    }),
    generation: GenerationSummarySchema,
  },
  { ref: 'ItemGameIndex' },
)

export type ItemGameIndex = Static<typeof ItemGameIndexSchema>

export const ItemPriceSchema = Type.Object(
  {
    purchase_price: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description:
            'The purchase price in this currency and version group, or null if unavailable.',
        }),
        Type.Null(),
      ]),
    ),
    sell_price: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 2147483647,
          description: 'The sell price in this currency and version group, or null if unavailable.',
        }),
        Type.Null(),
      ]),
    ),
    currency: CurrencySummarySchema,
    version_group: VersionGroupSummarySchema,
  },
  { ref: 'ItemPrice' },
)

export type ItemPrice = Static<typeof ItemPriceSchema>

export const ItemNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemName' },
)

export type ItemName = Static<typeof ItemNameSchema>

export const VersionSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'VersionSummary' },
)

export type VersionSummary = Static<typeof VersionSummarySchema>

export const PokemonHeldItemVersionSchema = Type.Object(
  {
    rarity: Type.Integer({ description: 'How often the item is held.' }),
    version: VersionSummarySchema,
  },
  { ref: 'PokemonHeldItemVersion' },
)

export type PokemonHeldItemVersion = Static<typeof PokemonHeldItemVersionSchema>

export const PokemonHeldItemSchema = Type.Object(
  {
    pokemon: PokemonSummarySchema,
    version_details: Type.Array(PokemonHeldItemVersionSchema, {
      description: 'The details for the version that this item is held in by the Pokémon.',
    }),
  },
  { ref: 'PokemonHeldItem' },
)

export type PokemonHeldItem = Static<typeof PokemonHeldItemSchema>

export const ItemSpritesSchema = Type.Object(
  {
    default: Type.Union([
      Type.String({ description: 'The default depiction of this item.' }),
      Type.Null(),
    ]),
  },
  { ref: 'ItemSprites' },
)

export type ItemSprites = Static<typeof ItemSpritesSchema>

export const MachineSummarySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MachineSummary' },
)

export type MachineSummary = Static<typeof MachineSummarySchema>

export const ItemMachineSchema = Type.Object(
  { machine: MachineSummarySchema, version_group: VersionGroupSummarySchema },
  { ref: 'ItemMachine' },
)

export type ItemMachine = Static<typeof ItemMachineSchema>

export const ItemDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    fling_power: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 130,
          description: 'The power of the move Fling when used with this item.',
        }),
        Type.Null(),
      ]),
    ),
    fling_effect: Type.Union([ItemFlingEffectSummarySchema, Type.Null()], {
      description: 'The effect of the move Fling when used with this item.',
    }),
    attributes: Type.Array(ItemAttributeSummarySchema, {
      description: 'A list of attributes this item has.',
      readOnly: true,
    }),
    category: ItemCategorySummarySchema,
    effect_entries: Type.Array(ItemEffectTextSchema, {
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(ItemFlavorTextSchema, {
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
    game_indices: Type.Array(ItemGameIndexSchema, {
      description: 'A list of game indices relevent to this item by generation.',
      readOnly: true,
    }),
    prices: Type.Array(ItemPriceSchema, {
      description:
        'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
      readOnly: true,
    }),
    names: Type.Array(ItemNameSchema, {
      description: 'The name of this item listed in different languages.',
      readOnly: true,
    }),
    held_by_pokemon: Type.Array(PokemonHeldItemSchema, {
      description: 'A list of Pokémon that might be found in the wild holding this item.',
      readOnly: true,
    }),
    sprites: ItemSpritesSchema,
    baby_trigger_for: Type.Union([EvolutionChainSummarySchema, Type.Null()], {
      description: 'An evolution chain this item requires to produce a bay during mating.',
      readOnly: true,
    }),
    machines: Type.Array(ItemMachineSchema, {
      description: 'A list of the machines related to this item.',
      readOnly: true,
    }),
  },
  { ref: 'ItemDetail' },
)

export type ItemDetail = Static<typeof ItemDetailSchema>

export const ItemFlingEffectEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemFlingEffectEffectText' },
)

export type ItemFlingEffectEffectText = Static<typeof ItemFlingEffectEffectTextSchema>

export const ItemFlingEffectDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    effect_entries: Type.Array(ItemFlingEffectEffectTextSchema, {
      description: 'The result of this fling effect listed in different languages.',
      readOnly: true,
    }),
    items: Type.Array(ItemSummarySchema, {
      description: 'A list of items that have this fling effect.',
      readOnly: true,
    }),
  },
  { ref: 'ItemFlingEffectDetail' },
)

export type ItemFlingEffectDetail = Static<typeof ItemFlingEffectDetailSchema>

export const ItemPocketNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'ItemPocketName' },
)

export type ItemPocketName = Static<typeof ItemPocketNameSchema>

export const ItemPocketDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    categories: Type.Array(ItemCategorySummarySchema, {
      description: 'A list of item categories that are relevant to this item pocket.',
      readOnly: true,
    }),
    names: Type.Array(ItemPocketNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'ItemPocketDetail' },
)

export type ItemPocketDetail = Static<typeof ItemPocketDetailSchema>

export const LanguageNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'LanguageName' },
)

export type LanguageName = Static<typeof LanguageNameSchema>

export const LanguageDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    official: Type.Optional(
      Type.Boolean({ description: 'Whether or not the games are published in this language.' }),
    ),
    iso639: Type.String({
      maxLength: 10,
      description:
        'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
    }),
    iso3166: Type.String({
      maxLength: 2,
      description:
        'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
    }),
    names: Type.Array(LanguageNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'LanguageDetail' },
)

export type LanguageDetail = Static<typeof LanguageDetailSchema>

export const LocationAreaEncounterVersionDetailSchema = Type.Object(
  {
    rate: Type.Integer({ description: 'The chance of an encounter to occur.' }),
    version: VersionSummarySchema,
  },
  { ref: 'LocationAreaEncounterVersionDetail' },
)

export type LocationAreaEncounterVersionDetail = Static<
  typeof LocationAreaEncounterVersionDetailSchema
>

export const LocationAreaEncounterRateSchema = Type.Object(
  {
    encounter_method: EncounterMethodSummarySchema,
    version_details: Type.Array(LocationAreaEncounterVersionDetailSchema, {
      description: 'The chance of the encounter to occur on a version of the game.',
    }),
  },
  { ref: 'LocationAreaEncounterRate' },
)

export type LocationAreaEncounterRate = Static<typeof LocationAreaEncounterRateSchema>

export const LocationAreaNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'LocationAreaName' },
)

export type LocationAreaName = Static<typeof LocationAreaNameSchema>

export const LocationAreaEncounterDetailSchema = Type.Object(
  {
    min_level: Type.Integer({
      description: 'The lowest level the Pokémon could be encountered at.',
    }),
    max_level: Type.Integer({
      description: 'The highest level the Pokémon could be encountered at.',
    }),
    chance: Type.Optional(
      Type.Integer({ description: 'Percent chance that this encounter will occur.', default: 0 }),
    ),
    method: Type.Optional(EncounterMethodSummarySchema),
    condition_values: Type.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of condition values that must be in effect for this encounter to occur.',
      readOnly: true,
    }),
    pokemon_details: Type.Union([EncounterPokemonDetailSchema, Type.Null()], {
      description: 'Additional properties of the encountered Pokémon, or null if unspecified.',
      readOnly: true,
    }),
  },
  { ref: 'LocationAreaEncounterDetail' },
)

export type LocationAreaEncounterDetail = Static<typeof LocationAreaEncounterDetailSchema>

export const LocationAreaPokemonEncounterVersionSchema = Type.Object(
  {
    version: VersionSummarySchema,
    max_chance: Type.Integer({ description: 'The total percentage of all encounter potential.' }),
    encounter_details: Type.Array(LocationAreaEncounterDetailSchema, {
      description: 'A list of encounters and their specifics.',
    }),
  },
  { ref: 'LocationAreaPokemonEncounterVersion' },
)

export type LocationAreaPokemonEncounterVersion = Static<
  typeof LocationAreaPokemonEncounterVersionSchema
>

export const LocationAreaPokemonEncounterSchema = Type.Object(
  {
    pokemon: PokemonSummarySchema,
    version_details: Type.Array(LocationAreaPokemonEncounterVersionSchema, {
      description:
        'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
    }),
  },
  { ref: 'LocationAreaPokemonEncounter' },
)

export type LocationAreaPokemonEncounter = Static<typeof LocationAreaPokemonEncounterSchema>

export const LocationAreaDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    game_index: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The internal id of an API resource within game data.',
    }),
    encounter_method_rates: Type.Array(LocationAreaEncounterRateSchema, {
      description:
        'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
      readOnly: true,
    }),
    location: LocationSummarySchema,
    names: Type.Array(LocationAreaNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_encounters: Type.Array(LocationAreaPokemonEncounterSchema, {
      description:
        'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
      readOnly: true,
    }),
  },
  { ref: 'LocationAreaDetail' },
)

export type LocationAreaDetail = Static<typeof LocationAreaDetailSchema>

export const LocationAreaSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'LocationAreaSummary' },
)

export type LocationAreaSummary = Static<typeof LocationAreaSummarySchema>

export const LocationNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'LocationName' },
)

export type LocationName = Static<typeof LocationNameSchema>

export const LocationGameIndexSchema = Type.Object(
  {
    game_index: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The internal id of an API resource within game data.',
    }),
    generation: GenerationSummarySchema,
  },
  { ref: 'LocationGameIndex' },
)

export type LocationGameIndex = Static<typeof LocationGameIndexSchema>

export const LocationDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    region: Type.Union([RegionSummarySchema, Type.Null()], {
      description: 'The region this location can be found in.',
    }),
    names: Type.Array(LocationNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    game_indices: Type.Array(LocationGameIndexSchema, {
      description: 'A list of game indices relevent to this location by generation.',
      readOnly: true,
    }),
    areas: Type.Array(LocationAreaSummarySchema, {
      description: 'Areas that can be found within this location.',
      readOnly: true,
    }),
  },
  { ref: 'LocationDetail' },
)

export type LocationDetail = Static<typeof LocationDetailSchema>

export const MachineDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    item: ItemSummarySchema,
    version_group: VersionGroupSummarySchema,
    move: MoveSummarySchema,
  },
  { ref: 'MachineDetail' },
)

export type MachineDetail = Static<typeof MachineDetailSchema>

export const MoveBattleStyleNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveBattleStyleName' },
)

export type MoveBattleStyleName = Static<typeof MoveBattleStyleNameSchema>

export const MoveBattleStyleDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(MoveBattleStyleNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'MoveBattleStyleDetail' },
)

export type MoveBattleStyleDetail = Static<typeof MoveBattleStyleDetailSchema>

export const MoveBattleStyleSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveBattleStyleSummary' },
)

export type MoveBattleStyleSummary = Static<typeof MoveBattleStyleSummarySchema>

export const MoveEffectEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    short_effect: Type.String({
      maxLength: 300,
      description: 'The localized effect text in brief.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveEffectEffectText' },
)

export type MoveEffectEffectText = Static<typeof MoveEffectEffectTextSchema>

export const MoveChangeSchema = Type.Object(
  {
    accuracy: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The percent value of how likely this move is to be successful.',
        }),
        Type.Null(),
      ]),
    ),
    power: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 250,
          description:
            'The base power before the listed version group, or null if power did not change.',
        }),
        Type.Null(),
      ]),
    ),
    pp: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 40,
          description: 'Power points. The number of times this move can be used.',
        }),
        Type.Null(),
      ]),
    ),
    effect_chance: Type.Union([
      Type.Integer({
        description: 'The percent value of how likely it is this moves effect will take effect.',
      }),
      Type.Null(),
    ]),
    effect_entries: Type.Array(MoveEffectEffectTextSchema, {
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
    type: Type.Union([TypeSummarySchema, Type.Null()], {
      description: 'The elemental type of this move.',
    }),
    version_group: VersionGroupSummarySchema,
  },
  { ref: 'MoveChange' },
)

export type MoveChange = Static<typeof MoveChangeSchema>

export const MoveComboUsageSchema = Type.Object(
  {
    use_before: Type.Union([
      Type.Array(MoveSummarySchema, { description: 'A list of moves to use before this move.' }),
      Type.Null(),
    ]),
    use_after: Type.Union([
      Type.Array(MoveSummarySchema, { description: 'A list of moves to use after this move.' }),
      Type.Null(),
    ]),
  },
  { ref: 'MoveComboUsage' },
)

export type MoveComboUsage = Static<typeof MoveComboUsageSchema>

export const MoveCombosSchema = Type.Object(
  { normal: MoveComboUsageSchema, super: MoveComboUsageSchema },
  { ref: 'MoveCombos' },
)

export type MoveCombos = Static<typeof MoveCombosSchema>

export const MoveDamageClassDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveDamageClassDescription' },
)

export type MoveDamageClassDescription = Static<typeof MoveDamageClassDescriptionSchema>

export const MoveDamageClassNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveDamageClassName' },
)

export type MoveDamageClassName = Static<typeof MoveDamageClassNameSchema>

export const MoveDamageClassDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    descriptions: Type.Array(MoveDamageClassDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that fall into this damage class.',
      readOnly: true,
    }),
    names: Type.Array(MoveDamageClassNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'MoveDamageClassDetail' },
)

export type MoveDamageClassDetail = Static<typeof MoveDamageClassDetailSchema>

export const MoveDamageClassSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveDamageClassSummary' },
)

export type MoveDamageClassSummary = Static<typeof MoveDamageClassSummarySchema>

export const MoveEffectChangeEffectTextSchema = Type.Object(
  {
    effect: Type.String({
      maxLength: 6000,
      description: 'The localized effect text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveEffectChangeEffectText' },
)

export type MoveEffectChangeEffectText = Static<typeof MoveEffectChangeEffectTextSchema>

export const MoveEffectChangeSchema = Type.Object(
  {
    version_group: VersionGroupSummarySchema,
    effect_entries: Type.Array(MoveEffectChangeEffectTextSchema, {
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'MoveEffectChange' },
)

export type MoveEffectChange = Static<typeof MoveEffectChangeSchema>

export const MoveMetaAilmentSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveMetaAilmentSummary' },
)

export type MoveMetaAilmentSummary = Static<typeof MoveMetaAilmentSummarySchema>

export const MoveMetaCategorySummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveMetaCategorySummary' },
)

export type MoveMetaCategorySummary = Static<typeof MoveMetaCategorySummarySchema>

export const MoveMetaSchema = Type.Object(
  {
    ailment: MoveMetaAilmentSummarySchema,
    category: MoveMetaCategorySummarySchema,
    min_hits: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 2,
          maximum: 6,
          description:
            'The minimum number of times this move hits. Null if it always only hits once.',
        }),
        Type.Null(),
      ]),
    ),
    max_hits: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 2,
          maximum: 10,
          description:
            'The maximum number of times this move hits. Null if it always only hits once.',
        }),
        Type.Null(),
      ]),
    ),
    min_turns: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 2,
          maximum: 15,
          description:
            'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
        }),
        Type.Null(),
      ]),
    ),
    max_turns: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 2,
          maximum: 15,
          description:
            'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
        }),
        Type.Null(),
      ]),
    ),
    drain: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -100,
          maximum: 100,
          description:
            'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
        }),
        Type.Null(),
      ]),
    ),
    healing: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -100,
          maximum: 100,
          description:
            "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
        }),
        Type.Null(),
      ]),
    ),
    crit_rate: Type.Optional(
      Type.Union([
        Type.Integer({ minimum: 0, maximum: 8, description: 'Critical hit rate bonus.' }),
        Type.Null(),
      ]),
    ),
    ailment_chance: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The likelihood this attack will cause an ailment.',
        }),
        Type.Null(),
      ]),
    ),
    flinch_chance: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The likelihood this attack will cause the target Pokémon to flinch.',
        }),
        Type.Null(),
      ]),
    ),
    stat_chance: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The likelihood this attack will cause a stat change in the target Pokémon.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'MoveMeta' },
)

export type MoveMeta = Static<typeof MoveMetaSchema>

export const MoveNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveName' },
)

export type MoveName = Static<typeof MoveNameSchema>

export const MoveMetaStatChangeSchema = Type.Object(
  {
    change: Type.Integer({ minimum: -6, maximum: 6, description: 'The amount of change.' }),
    stat: StatSummarySchema,
  },
  { ref: 'MoveMetaStatChange' },
)

export type MoveMetaStatChange = Static<typeof MoveMetaStatChangeSchema>

export const SuperContestEffectSummarySchema = Type.Object(
  {
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'SuperContestEffectSummary' },
)

export type SuperContestEffectSummary = Static<typeof SuperContestEffectSummarySchema>

export const MoveTargetSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveTargetSummary' },
)

export type MoveTargetSummary = Static<typeof MoveTargetSummarySchema>

export const MoveFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      description: 'The localized flavor text for an api resource in a specific language.',
    }),
    language: LanguageSummarySchema,
    version_group: VersionGroupSummarySchema,
  },
  { ref: 'MoveFlavorText' },
)

export type MoveFlavorText = Static<typeof MoveFlavorTextSchema>

export const MoveDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    accuracy: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 100,
          description: 'The percent value of how likely this move is to be successful.',
        }),
        Type.Null(),
      ]),
    ),
    effect_chance: Type.Union([
      Type.Integer({
        description: 'The percent value of how likely it is this moves effect will happen.',
      }),
      Type.Null(),
    ]),
    pp: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 40,
          description: 'Power points. The number of times this move can be used.',
        }),
        Type.Null(),
      ]),
    ),
    priority: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -8,
          maximum: 8,
          description:
            'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
        }),
        Type.Null(),
      ]),
    ),
    power: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The base power of this move, or null if it has no fixed base power.',
        }),
        Type.Null(),
      ]),
    ),
    contest_combos: Type.Union([MoveCombosSchema, Type.Null()], {
      description: 'A detail of normal and super contest combos that require this move.',
      readOnly: true,
    }),
    contest_type: Type.Union([ContestTypeSummarySchema, Type.Null()], {
      description: 'The type of appeal this move gives a Pokémon when used in a contest.',
    }),
    contest_effect: Type.Union([ContestEffectSummarySchema, Type.Null()], {
      description: 'The effect the move has when used in a contest.',
    }),
    damage_class: MoveDamageClassSummarySchema,
    effect_entries: Type.Array(MoveEffectEffectTextSchema, {
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
    effect_changes: Type.Array(MoveEffectChangeSchema, {
      description:
        'The list of previous effects this move has had across version groups of the games.',
      readOnly: true,
    }),
    generation: GenerationSummarySchema,
    meta: Type.Union([MoveMetaSchema, Type.Null()], {
      description: 'Metadata about this move',
      readOnly: true,
    }),
    names: Type.Array(MoveNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    past_values: Type.Array(MoveChangeSchema, {
      description: 'A list of move resource value changes across version groups of the game.',
      readOnly: true,
    }),
    stat_changes: Type.Array(MoveMetaStatChangeSchema, {
      description: 'A list of stats this moves effects and how much it effects them.',
      readOnly: true,
    }),
    super_contest_effect: Type.Union([SuperContestEffectSummarySchema, Type.Null()], {
      description: 'The effect the move has when used in a super contest.',
    }),
    target: MoveTargetSummarySchema,
    type: TypeSummarySchema,
    machines: Type.Array(ItemMachineSchema, {
      description: 'A list of the machines that teach this move.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(MoveFlavorTextSchema, {
      description: 'The flavor text of this move listed in different languages.',
      readOnly: true,
    }),
    learned_by_pokemon: Type.Array(PokemonSummarySchema, {
      description: 'List of Pokemon that can learn the move',
      readOnly: true,
    }),
  },
  { ref: 'MoveDetail' },
)

export type MoveDetail = Static<typeof MoveDetailSchema>

export const MoveLearnMethodDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveLearnMethodDescription' },
)

export type MoveLearnMethodDescription = Static<typeof MoveLearnMethodDescriptionSchema>

export const MoveLearnMethodNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveLearnMethodName' },
)

export type MoveLearnMethodName = Static<typeof MoveLearnMethodNameSchema>

export const MoveLearnMethodDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(MoveLearnMethodNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    descriptions: Type.Array(MoveLearnMethodDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
    version_groups: Type.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups where moves can be learned through this method.',
      readOnly: true,
    }),
  },
  { ref: 'MoveLearnMethodDetail' },
)

export type MoveLearnMethodDetail = Static<typeof MoveLearnMethodDetailSchema>

export const MoveLearnMethodSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'MoveLearnMethodSummary' },
)

export type MoveLearnMethodSummary = Static<typeof MoveLearnMethodSummarySchema>

export const MoveMetaAilmentNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveMetaAilmentName' },
)

export type MoveMetaAilmentName = Static<typeof MoveMetaAilmentNameSchema>

export const MoveMetaAilmentDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that cause this ailment.',
      readOnly: true,
    }),
    names: Type.Array(MoveMetaAilmentNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'MoveMetaAilmentDetail' },
)

export type MoveMetaAilmentDetail = Static<typeof MoveMetaAilmentDetailSchema>

export const MoveMetaCategoryDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveMetaCategoryDescription' },
)

export type MoveMetaCategoryDescription = Static<typeof MoveMetaCategoryDescriptionSchema>

export const MoveMetaCategoryDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    descriptions: Type.Array(MoveMetaCategoryDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that fall into this category.',
      readOnly: true,
    }),
  },
  { ref: 'MoveMetaCategoryDetail' },
)

export type MoveMetaCategoryDetail = Static<typeof MoveMetaCategoryDetailSchema>

export const MoveStatChangeSchema = Type.Object(
  {
    change: Type.Integer({
      minimum: -6,
      maximum: 6,
      description: 'The maximum amount of change to the referenced stat.',
    }),
    move: MoveSummarySchema,
  },
  { ref: 'MoveStatChange' },
)

export type MoveStatChange = Static<typeof MoveStatChangeSchema>

export const MoveTargetDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveTargetDescription' },
)

export type MoveTargetDescription = Static<typeof MoveTargetDescriptionSchema>

export const MoveTargetNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'MoveTargetName' },
)

export type MoveTargetName = Static<typeof MoveTargetNameSchema>

export const MoveTargetDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    descriptions: Type.Array(MoveTargetDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that that are directed at this target.',
      readOnly: true,
    }),
    names: Type.Array(MoveTargetNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'MoveTargetDetail' },
)

export type MoveTargetDetail = Static<typeof MoveTargetDetailSchema>

export const NatureBattleStylePreferenceSchema = Type.Object(
  {
    low_hp_preference: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Chance of using the move, in percent, if HP is under one half.',
    }),
    high_hp_preference: Type.Integer({
      minimum: 0,
      maximum: 100,
      description: 'Chance of using the move, in percent, if HP is over one half.',
    }),
    move_battle_style: MoveBattleStyleSummarySchema,
  },
  { ref: 'NatureBattleStylePreference' },
)

export type NatureBattleStylePreference = Static<typeof NatureBattleStylePreferenceSchema>

export const PokeathlonStatSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokeathlonStatSummary' },
)

export type PokeathlonStatSummary = Static<typeof PokeathlonStatSummarySchema>

export const NaturePokeathlonStatSchema = Type.Object(
  {
    max_change: Type.Integer({ minimum: -2, maximum: 2, description: 'The amount of change.' }),
    pokeathlon_stat: PokeathlonStatSummarySchema,
  },
  { ref: 'NaturePokeathlonStat' },
)

export type NaturePokeathlonStat = Static<typeof NaturePokeathlonStatSchema>

export const NatureNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'NatureName' },
)

export type NatureName = Static<typeof NatureNameSchema>

export const NatureDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    decreased_stat: Type.Union([StatSummarySchema, Type.Null()], {
      description: 'The stat decreased by 10% in Pokémon with this nature.',
    }),
    increased_stat: Type.Union([StatSummarySchema, Type.Null()], {
      description: 'The stat increased by 10% in Pokémon with this nature.',
    }),
    likes_flavor: Type.Union([BerryFlavorSummarySchema, Type.Null()], {
      description: 'The flavor liked by Pokémon with this nature.',
    }),
    hates_flavor: Type.Union([BerryFlavorSummarySchema, Type.Null()], {
      description: 'The flavor hated by Pokémon with this nature.',
    }),
    pokeathlon_stat_changes: Type.Array(NaturePokeathlonStatSchema, {
      description: 'A list of Pokéathlon stats this nature effects and how much it effects them.',
      readOnly: true,
    }),
    move_battle_style_preferences: Type.Array(NatureBattleStylePreferenceSchema, {
      description:
        'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
      readOnly: true,
    }),
    names: Type.Array(NatureNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'NatureDetail' },
)

export type NatureDetail = Static<typeof NatureDetailSchema>

export const PaginatedAbilitySummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/ability/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/ability/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(AbilitySummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedAbilitySummaryList' },
)

export type PaginatedAbilitySummaryList = Static<typeof PaginatedAbilitySummaryListSchema>

export const PaginatedBerryFirmnessSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(BerryFirmnessSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedBerryFirmnessSummaryList' },
)

export type PaginatedBerryFirmnessSummaryList = Static<
  typeof PaginatedBerryFirmnessSummaryListSchema
>

export const PaginatedBerryFlavorSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(BerryFlavorSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedBerryFlavorSummaryList' },
)

export type PaginatedBerryFlavorSummaryList = Static<typeof PaginatedBerryFlavorSummaryListSchema>

export const PaginatedBerrySummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/berry/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/berry/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(BerrySummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedBerrySummaryList' },
)

export type PaginatedBerrySummaryList = Static<typeof PaginatedBerrySummaryListSchema>

export const PaginatedCharacteristicSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/characteristic/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/characteristic/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(CharacteristicSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedCharacteristicSummaryList' },
)

export type PaginatedCharacteristicSummaryList = Static<
  typeof PaginatedCharacteristicSummaryListSchema
>

export const PaginatedContestEffectSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ContestEffectSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedContestEffectSummaryList' },
)

export type PaginatedContestEffectSummaryList = Static<
  typeof PaginatedContestEffectSummaryListSchema
>

export const PaginatedContestTypeSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/contest-type/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/contest-type/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ContestTypeSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedContestTypeSummaryList' },
)

export type PaginatedContestTypeSummaryList = Static<typeof PaginatedContestTypeSummaryListSchema>

export const PaginatedCurrencySummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/currency/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/currency/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(CurrencySummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedCurrencySummaryList' },
)

export type PaginatedCurrencySummaryList = Static<typeof PaginatedCurrencySummaryListSchema>

export const PaginatedEggGroupSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/egg-group/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/egg-group/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EggGroupSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEggGroupSummaryList' },
)

export type PaginatedEggGroupSummaryList = Static<typeof PaginatedEggGroupSummaryListSchema>

export const PaginatedEncounterConditionSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EncounterConditionSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEncounterConditionSummaryList' },
)

export type PaginatedEncounterConditionSummaryList = Static<
  typeof PaginatedEncounterConditionSummaryListSchema
>

export const PaginatedEncounterConditionValueSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEncounterConditionValueSummaryList' },
)

export type PaginatedEncounterConditionValueSummaryList = Static<
  typeof PaginatedEncounterConditionValueSummaryListSchema
>

export const PaginatedEncounterMethodSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EncounterMethodSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEncounterMethodSummaryList' },
)

export type PaginatedEncounterMethodSummaryList = Static<
  typeof PaginatedEncounterMethodSummaryListSchema
>

export const PaginatedEvolutionChainSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EvolutionChainSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEvolutionChainSummaryList' },
)

export type PaginatedEvolutionChainSummaryList = Static<
  typeof PaginatedEvolutionChainSummaryListSchema
>

export const PaginatedEvolutionTriggerSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EvolutionTriggerSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEvolutionTriggerSummaryList' },
)

export type PaginatedEvolutionTriggerSummaryList = Static<
  typeof PaginatedEvolutionTriggerSummaryListSchema
>

export const PaginatedEvolutionVariableSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(EvolutionVariableSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedEvolutionVariableSummaryList' },
)

export type PaginatedEvolutionVariableSummaryList = Static<
  typeof PaginatedEvolutionVariableSummaryListSchema
>

export const PaginatedGenderSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/gender/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/gender/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(GenderSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedGenderSummaryList' },
)

export type PaginatedGenderSummaryList = Static<typeof PaginatedGenderSummaryListSchema>

export const PaginatedGenerationSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/generation/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/generation/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(GenerationSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedGenerationSummaryList' },
)

export type PaginatedGenerationSummaryList = Static<typeof PaginatedGenerationSummaryListSchema>

export const PaginatedGrowthRateSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(GrowthRateSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedGrowthRateSummaryList' },
)

export type PaginatedGrowthRateSummaryList = Static<typeof PaginatedGrowthRateSummaryListSchema>

export const PaginatedItemAttributeSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ItemAttributeSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedItemAttributeSummaryList' },
)

export type PaginatedItemAttributeSummaryList = Static<
  typeof PaginatedItemAttributeSummaryListSchema
>

export const PaginatedItemCategorySummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/item-category/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/item-category/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ItemCategorySummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedItemCategorySummaryList' },
)

export type PaginatedItemCategorySummaryList = Static<typeof PaginatedItemCategorySummaryListSchema>

export const PaginatedItemFlingEffectSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ItemFlingEffectSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedItemFlingEffectSummaryList' },
)

export type PaginatedItemFlingEffectSummaryList = Static<
  typeof PaginatedItemFlingEffectSummaryListSchema
>

export const PaginatedItemPocketSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ItemPocketSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedItemPocketSummaryList' },
)

export type PaginatedItemPocketSummaryList = Static<typeof PaginatedItemPocketSummaryListSchema>

export const PaginatedItemSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/item/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/item/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(ItemSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedItemSummaryList' },
)

export type PaginatedItemSummaryList = Static<typeof PaginatedItemSummaryListSchema>

export const PaginatedLanguageSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/language/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/language/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(LanguageSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedLanguageSummaryList' },
)

export type PaginatedLanguageSummaryList = Static<typeof PaginatedLanguageSummaryListSchema>

export const PaginatedLocationAreaSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/location-area/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/location-area/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(LocationAreaSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedLocationAreaSummaryList' },
)

export type PaginatedLocationAreaSummaryList = Static<typeof PaginatedLocationAreaSummaryListSchema>

export const PaginatedLocationSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/location/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/location/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(LocationSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedLocationSummaryList' },
)

export type PaginatedLocationSummaryList = Static<typeof PaginatedLocationSummaryListSchema>

export const PaginatedMachineSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/machine/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/machine/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MachineSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMachineSummaryList' },
)

export type PaginatedMachineSummaryList = Static<typeof PaginatedMachineSummaryListSchema>

export const PaginatedMoveBattleStyleSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveBattleStyleSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveBattleStyleSummaryList' },
)

export type PaginatedMoveBattleStyleSummaryList = Static<
  typeof PaginatedMoveBattleStyleSummaryListSchema
>

export const PaginatedMoveDamageClassSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveDamageClassSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveDamageClassSummaryList' },
)

export type PaginatedMoveDamageClassSummaryList = Static<
  typeof PaginatedMoveDamageClassSummaryListSchema
>

export const PaginatedMoveLearnMethodSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveLearnMethodSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveLearnMethodSummaryList' },
)

export type PaginatedMoveLearnMethodSummaryList = Static<
  typeof PaginatedMoveLearnMethodSummaryListSchema
>

export const PaginatedMoveMetaAilmentSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveMetaAilmentSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveMetaAilmentSummaryList' },
)

export type PaginatedMoveMetaAilmentSummaryList = Static<
  typeof PaginatedMoveMetaAilmentSummaryListSchema
>

export const PaginatedMoveMetaCategorySummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-category/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-category/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveMetaCategorySummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveMetaCategorySummaryList' },
)

export type PaginatedMoveMetaCategorySummaryList = Static<
  typeof PaginatedMoveMetaCategorySummaryListSchema
>

export const PaginatedMoveSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveSummaryList' },
)

export type PaginatedMoveSummaryList = Static<typeof PaginatedMoveSummaryListSchema>

export const PaginatedMoveTargetSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/move-target/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/move-target/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(MoveTargetSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedMoveTargetSummaryList' },
)

export type PaginatedMoveTargetSummaryList = Static<typeof PaginatedMoveTargetSummaryListSchema>

export const PaginatedNatureSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/nature/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/nature/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(NatureSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedNatureSummaryList' },
)

export type PaginatedNatureSummaryList = Static<typeof PaginatedNatureSummaryListSchema>

export const PalParkAreaSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PalParkAreaSummary' },
)

export type PalParkAreaSummary = Static<typeof PalParkAreaSummarySchema>

export const PaginatedPalParkAreaSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PalParkAreaSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPalParkAreaSummaryList' },
)

export type PaginatedPalParkAreaSummaryList = Static<typeof PaginatedPalParkAreaSummaryListSchema>

export const PaginatedPokeathlonStatSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokeathlonStatSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokeathlonStatSummaryList' },
)

export type PaginatedPokeathlonStatSummaryList = Static<
  typeof PaginatedPokeathlonStatSummaryListSchema
>

export const PokedexSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokedexSummary' },
)

export type PokedexSummary = Static<typeof PokedexSummarySchema>

export const PaginatedPokedexSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokedex/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokedex/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokedexSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokedexSummaryList' },
)

export type PaginatedPokedexSummaryList = Static<typeof PaginatedPokedexSummaryListSchema>

export const PokemonColorSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonColorSummary' },
)

export type PokemonColorSummary = Static<typeof PokemonColorSummarySchema>

export const PaginatedPokemonColorSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonColorSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonColorSummaryList' },
)

export type PaginatedPokemonColorSummaryList = Static<typeof PaginatedPokemonColorSummaryListSchema>

export const PaginatedPokemonFormSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonFormSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonFormSummaryList' },
)

export type PaginatedPokemonFormSummaryList = Static<typeof PaginatedPokemonFormSummaryListSchema>

export const PokemonHabitatSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonHabitatSummary' },
)

export type PokemonHabitatSummary = Static<typeof PokemonHabitatSummarySchema>

export const PaginatedPokemonHabitatSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonHabitatSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonHabitatSummaryList' },
)

export type PaginatedPokemonHabitatSummaryList = Static<
  typeof PaginatedPokemonHabitatSummaryListSchema
>

export const PokemonShapeSummarySchema = Type.Object(
  {
    name: Type.String({ maxLength: 200, description: 'The name of the referenced resource.' }),
    url: Type.String({
      format: 'uri',
      description: 'The URL of the referenced resource.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonShapeSummary' },
)

export type PokemonShapeSummary = Static<typeof PokemonShapeSummarySchema>

export const PaginatedPokemonShapeSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonShapeSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonShapeSummaryList' },
)

export type PaginatedPokemonShapeSummaryList = Static<typeof PaginatedPokemonShapeSummaryListSchema>

export const PaginatedPokemonSpeciesSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonSpeciesSummaryList' },
)

export type PaginatedPokemonSpeciesSummaryList = Static<
  typeof PaginatedPokemonSpeciesSummaryListSchema
>

export const PaginatedPokemonSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/pokemon/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/pokemon/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(PokemonSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedPokemonSummaryList' },
)

export type PaginatedPokemonSummaryList = Static<typeof PaginatedPokemonSummaryListSchema>

export const PaginatedRegionSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/region/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/region/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(RegionSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedRegionSummaryList' },
)

export type PaginatedRegionSummaryList = Static<typeof PaginatedRegionSummaryListSchema>

export const PaginatedStatSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/stat/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/stat/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(StatSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedStatSummaryList' },
)

export type PaginatedStatSummaryList = Static<typeof PaginatedStatSummaryListSchema>

export const PaginatedSuperContestEffectSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(SuperContestEffectSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedSuperContestEffectSummaryList' },
)

export type PaginatedSuperContestEffectSummaryList = Static<
  typeof PaginatedSuperContestEffectSummaryListSchema
>

export const PaginatedTypeSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/type/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/type/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(TypeSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedTypeSummaryList' },
)

export type PaginatedTypeSummaryList = Static<typeof PaginatedTypeSummaryListSchema>

export const PaginatedVersionGroupSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/version-group/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/version-group/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(VersionGroupSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedVersionGroupSummaryList' },
)

export type PaginatedVersionGroupSummaryList = Static<typeof PaginatedVersionGroupSummaryListSchema>

export const PaginatedVersionSummaryListSchema = Type.Object(
  {
    count: Type.Integer({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
    next: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description: 'The URL for the next page in the list, or null if there is no next page.',
          examples: ['https://pokeapi.co/api/v2/version/?offset=40&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    previous: Type.Optional(
      Type.Union([
        Type.String({
          format: 'uri',
          description:
            'The URL for the previous page in the list, or null if there is no previous page.',
          examples: ['https://pokeapi.co/api/v2/version/?offset=0&limit=20'],
        }),
        Type.Null(),
      ]),
    ),
    results: Type.Array(VersionSummarySchema, {
      description: 'A list of API resources on this page.',
    }),
  },
  { ref: 'PaginatedVersionSummaryList' },
)

export type PaginatedVersionSummaryList = Static<typeof PaginatedVersionSummaryListSchema>

export const PalParkAreaNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PalParkAreaName' },
)

export type PalParkAreaName = Static<typeof PalParkAreaNameSchema>

export const PalParkEncounterSchema = Type.Object(
  {
    base_score: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'The base score given to the player when this Pokémon is caught during a pal park run.',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'The base rate for encountering this Pokémon in this pal park area.',
    }),
    pokemon_species: PokemonSpeciesSummarySchema,
  },
  { ref: 'PalParkEncounter' },
)

export type PalParkEncounter = Static<typeof PalParkEncounterSchema>

export const PalParkAreaDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(PalParkAreaNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_encounters: Type.Array(PalParkEncounterSchema, {
      description: 'A list of Pokémon encountered in thi pal park area along with details.',
      readOnly: true,
    }),
  },
  { ref: 'PalParkAreaDetail' },
)

export type PalParkAreaDetail = Static<typeof PalParkAreaDetailSchema>

export const PokeapiMetaResponseSchema = Type.Object(
  {
    deploy_date: Type.Union([
      Type.String({ description: 'The deployment time as a Unix timestamp string.' }),
      Type.Null(),
    ]),
    hash: Type.Union([
      Type.String({ description: 'The source commit hash used for this deployment.' }),
      Type.Null(),
    ]),
    tag: Type.Union([
      Type.String({ description: 'The deployment tag, or null if the deployment has no tag.' }),
      Type.Null(),
    ]),
  },
  { ref: 'PokeapiMetaResponse' },
)

export type PokeapiMetaResponse = Static<typeof PokeapiMetaResponseSchema>

export const PokeathlonStatAffectingNatureSchema = Type.Object(
  {
    max_change: Type.Integer({
      minimum: -2,
      maximum: 2,
      description: 'The maximum amount of change to the referenced Pokéathlon stat.',
    }),
    nature: NatureSummarySchema,
  },
  { ref: 'PokeathlonStatAffectingNature' },
)

export type PokeathlonStatAffectingNature = Static<typeof PokeathlonStatAffectingNatureSchema>

export const PokeathlonStatAffectingNaturesSchema = Type.Object(
  {
    increase: Type.Array(PokeathlonStatAffectingNatureSchema, {
      description: 'A list of natures and how they change the referenced Pokéathlon stat.',
    }),
    decrease: Type.Array(PokeathlonStatAffectingNatureSchema, {
      description: 'A list of natures and how they change the referenced Pokéathlon stat.',
    }),
  },
  { ref: 'PokeathlonStatAffectingNatures' },
)

export type PokeathlonStatAffectingNatures = Static<typeof PokeathlonStatAffectingNaturesSchema>

export const PokeathlonStatNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokeathlonStatName' },
)

export type PokeathlonStatName = Static<typeof PokeathlonStatNameSchema>

export const PokeathlonStatDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    affecting_natures: PokeathlonStatAffectingNaturesSchema,
    names: Type.Array(PokeathlonStatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'PokeathlonStatDetail' },
)

export type PokeathlonStatDetail = Static<typeof PokeathlonStatDetailSchema>

export const PokedexDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'PokedexDescription' },
)

export type PokedexDescription = Static<typeof PokedexDescriptionSchema>

export const PokedexNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokedexName' },
)

export type PokedexName = Static<typeof PokedexNameSchema>

export const PokemonDexNumberSchema = Type.Object(
  {
    entry_number: Type.Integer({
      description: 'The index of this Pokémon species entry within the Pokédex.',
    }),
    pokemon_species: PokemonSpeciesSummarySchema,
  },
  { ref: 'PokemonDexNumber' },
)

export type PokemonDexNumber = Static<typeof PokemonDexNumberSchema>

export const PokedexDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    is_main_series: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not this Pokédex originated in the main series of the video games.',
      }),
    ),
    descriptions: Type.Array(PokedexDescriptionSchema, {
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
    names: Type.Array(PokedexNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_entries: Type.Array(PokemonDexNumberSchema, {
      description: 'A list of Pokémon catalogued in this Pokédex and their indexes.',
      readOnly: true,
    }),
    region: Type.Union([RegionSummarySchema, Type.Null()], {
      description: 'The region this Pokédex catalogues Pokémon for.',
    }),
    version_groups: Type.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups this Pokédex is relevant to.',
      readOnly: true,
    }),
  },
  { ref: 'PokedexDetail' },
)

export type PokedexDetail = Static<typeof PokedexDetailSchema>

export const PokemonAbilitySchema = Type.Object(
  {
    is_hidden: Type.Optional(
      Type.Boolean({ description: 'Whether or not this is a hidden ability.' }),
    ),
    slot: Type.Integer({
      minimum: 1,
      maximum: 3,
      description: 'The slot this ability occupies in this Pokémon species.',
    }),
    ability: AbilitySummarySchema,
  },
  { ref: 'PokemonAbility' },
)

export type PokemonAbility = Static<typeof PokemonAbilitySchema>

export const PokemonAbilityPastSchema = Type.Object(
  {
    is_hidden: Type.Optional(
      Type.Boolean({ description: 'Whether or not this is a hidden ability.' }),
    ),
    slot: Type.Integer({
      minimum: 1,
      maximum: 3,
      description: 'The slot this ability occupies in this Pokémon species.',
    }),
    ability: Type.Union([AbilitySummarySchema, Type.Null()], {
      description: 'The ability the Pokémon may have.',
    }),
  },
  { ref: 'PokemonAbilityPast' },
)

export type PokemonAbilityPast = Static<typeof PokemonAbilityPastSchema>

export const PokemonColorNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonColorName' },
)

export type PokemonColorName = Static<typeof PokemonColorNameSchema>

export const PokemonColorDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(PokemonColorNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that have this color.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonColorDetail' },
)

export type PokemonColorDetail = Static<typeof PokemonColorDetailSchema>

export const PokemonCriesSchema = Type.Object(
  {
    latest: Type.Union([
      Type.String({ description: "The latest depiction of this Pokémon's cry." }),
      Type.Null(),
    ]),
    legacy: Type.Union([
      Type.String({ description: "The legacy depiction of this Pokémon's cry." }),
      Type.Null(),
    ]),
  },
  { ref: 'PokemonCries' },
)

export type PokemonCries = Static<typeof PokemonCriesSchema>

export const PokemonPastAbilitySchema = Type.Object(
  {
    abilities: Type.Array(PokemonAbilityPastSchema, {
      description:
        'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
    }),
    generation: GenerationSummarySchema,
  },
  { ref: 'PokemonPastAbility' },
)

export type PokemonPastAbility = Static<typeof PokemonPastAbilitySchema>

export const PokemonGameIndexSchema = Type.Object(
  {
    game_index: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The internal id of an API resource within game data.',
    }),
    version: VersionSummarySchema,
  },
  { ref: 'PokemonGameIndex' },
)

export type PokemonGameIndex = Static<typeof PokemonGameIndexSchema>

export const PokemonHeldItemSummarySchema = Type.Object(
  {
    item: ItemSummarySchema,
    version_details: Type.Array(PokemonHeldItemVersionSchema, {
      description: 'The details of the different versions in which the item is held.',
    }),
  },
  { ref: 'PokemonHeldItemSummary' },
)

export type PokemonHeldItemSummary = Static<typeof PokemonHeldItemSummarySchema>

export const PokemonMoveVersionGroupSchema = Type.Object(
  {
    level_learned_at: Type.Integer({ description: 'The minimum level to learn the move.' }),
    move_learn_method: MoveLearnMethodSummarySchema,
    version_group: VersionGroupSummarySchema,
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
        }),
        Type.Null(),
      ]),
    ),
    enhancement_level: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PokemonMoveVersionGroup' },
)

export type PokemonMoveVersionGroup = Static<typeof PokemonMoveVersionGroupSchema>

export const PokemonMoveSchema = Type.Object(
  {
    move: MoveSummarySchema,
    version_group_details: Type.Array(PokemonMoveVersionGroupSchema, {
      description: 'The details of the version in which the Pokémon can learn the move.',
    }),
  },
  { ref: 'PokemonMove' },
)

export type PokemonMove = Static<typeof PokemonMoveSchema>

export const PokemonSpritesOtherDreamWorldSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description:
          'The URL of the default Pokémon Dream World front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_female: Type.Union([
      Type.String({
        description:
          'The URL of the female Pokémon Dream World front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PokemonSpritesOtherDreamWorld' },
)

export type PokemonSpritesOtherDreamWorld = Static<typeof PokemonSpritesOtherDreamWorldSchema>

export const PokemonSpritesOtherHomeSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description: 'The URL of the default Pokémon HOME front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_female: Type.Union([
      Type.String({
        description: 'The URL of the female Pokémon HOME front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_shiny: Type.Union([
      Type.String({
        description: 'The URL of the shiny Pokémon HOME front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_shiny_female: Type.Union([
      Type.String({
        description:
          'The URL of the shiny female Pokémon HOME front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PokemonSpritesOtherHome' },
)

export type PokemonSpritesOtherHome = Static<typeof PokemonSpritesOtherHomeSchema>

export const PokemonSpritesOtherShowdownSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description: 'The URL of the default Pokémon Showdown front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_female: Type.Union([
      Type.String({
        description: 'The URL of the female Pokémon Showdown front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_shiny: Type.Union([
      Type.String({
        description: 'The URL of the shiny Pokémon Showdown front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_shiny_female: Type.Union([
      Type.String({
        description:
          'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    back_default: Type.Union([
      Type.String({
        description: 'The URL of the default Pokémon Showdown back image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    back_female: Type.Union([
      Type.String({
        description: 'The URL of the female Pokémon Showdown back image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    back_shiny: Type.Union([
      Type.String({
        description: 'The URL of the shiny Pokémon Showdown back image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    back_shiny_female: Type.Union([
      Type.String({
        description:
          'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
      }),
      Type.Null(),
    ]),
  },
  { ref: 'PokemonSpritesOtherShowdown' },
)

export type PokemonSpritesOtherShowdown = Static<typeof PokemonSpritesOtherShowdownSchema>

export const PokemonSpritesOtherOfficialArtworkSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description: 'The URL of the default front official artwork, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    front_shiny: Type.Union([
      Type.String({
        description: 'The URL of the shiny front official artwork, or null if unavailable.',
      }),
      Type.Null(),
    ]),
    versions: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()), {
        description:
          'Additional official artwork grouped by version. Available keys vary by resource.',
      }),
    ),
  },
  { ref: 'PokemonSpritesOtherOfficialArtwork' },
)

export type PokemonSpritesOtherOfficialArtwork = Static<
  typeof PokemonSpritesOtherOfficialArtworkSchema
>

export const PokemonSpritesOtherSchema = Type.Object(
  {
    dream_world: Type.Optional(PokemonSpritesOtherDreamWorldSchema),
    home: Type.Optional(PokemonSpritesOtherHomeSchema),
    showdown: Type.Optional(PokemonSpritesOtherShowdownSchema),
    'official-artwork': Type.Optional(PokemonSpritesOtherOfficialArtworkSchema),
  },
  { ref: 'PokemonSpritesOther' },
)

export type PokemonSpritesOther = Static<typeof PokemonSpritesOtherSchema>

export const PokemonSpritesSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description: 'The default depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    front_shiny: Type.Union([
      Type.String({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
      Type.Null(),
    ]),
    front_female: Type.Union([
      Type.String({
        description: 'The female depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    front_shiny_female: Type.Union([
      Type.String({
        description: 'The shiny female depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    back_default: Type.Union([
      Type.String({
        description: 'The default depiction of this Pokémon from the back in battle.',
      }),
      Type.Null(),
    ]),
    back_shiny: Type.Union([
      Type.String({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
      Type.Null(),
    ]),
    back_female: Type.Union([
      Type.String({ description: 'The female depiction of this Pokémon from the back in battle.' }),
      Type.Null(),
    ]),
    back_shiny_female: Type.Union([
      Type.String({
        description: 'The shiny female depiction of this Pokémon from the back in battle.',
      }),
      Type.Null(),
    ]),
    other: Type.Optional(PokemonSpritesOtherSchema),
    versions: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()), {
        description: 'Sprites grouped by generation and game. Available keys vary by resource.',
      }),
    ),
  },
  { ref: 'PokemonSprites' },
)

export type PokemonSprites = Static<typeof PokemonSpritesSchema>

export const PokemonStatSchema = Type.Object(
  {
    base_stat: Type.Integer({
      minimum: 1,
      maximum: 255,
      description: 'The base value of the stat.',
    }),
    effort: Type.Integer({
      minimum: 0,
      maximum: 255,
      description: 'The effort points (EV) the Pokémon has in the stat.',
    }),
    stat: StatSummarySchema,
  },
  { ref: 'PokemonStat' },
)

export type PokemonStat = Static<typeof PokemonStatSchema>

export const PokemonPastStatSchema = Type.Object(
  {
    generation: GenerationSummarySchema,
    stats: Type.Array(PokemonStatSchema, {
      description: 'The stat the Pokémon had up to and including the listed generation.',
    }),
  },
  { ref: 'PokemonPastStat' },
)

export type PokemonPastStat = Static<typeof PokemonPastStatSchema>

export const PokemonTypeSchema = Type.Object(
  {
    slot: Type.Integer({
      minimum: 1,
      maximum: 2,
      description: "The order the Pokémon's types are listed in.",
    }),
    type: TypeSummarySchema,
  },
  { ref: 'PokemonType' },
)

export type PokemonType = Static<typeof PokemonTypeSchema>

export const PokemonPastTypeSchema = Type.Object(
  {
    generation: GenerationSummarySchema,
    types: Type.Array(PokemonTypeSchema, {
      description:
        'The types the referenced pokémon had up to and including the listed generation.',
    }),
  },
  { ref: 'PokemonPastType' },
)

export type PokemonPastType = Static<typeof PokemonPastTypeSchema>

export const PokemonDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    base_experience: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The base experience gained for defeating this Pokémon.',
        }),
        Type.Null(),
      ]),
    ),
    height: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The height of this Pokémon in decimetres.',
        }),
        Type.Null(),
      ]),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'Set for exactly one Pokémon used as the default for each species.',
      }),
    ),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 32767,
          description:
            'Order for sorting. Almost national order, except families are grouped together.',
        }),
        Type.Null(),
      ]),
    ),
    weight: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: 'The weight of this Pokémon in hectograms.',
        }),
        Type.Null(),
      ]),
    ),
    abilities: Type.Array(PokemonAbilitySchema, {
      description: 'A list of abilities this Pokémon could potentially have.',
      readOnly: true,
    }),
    past_abilities: Type.Array(PokemonPastAbilitySchema, {
      description: 'A list of details showing abilities this pokémon had in previous generations',
      readOnly: true,
    }),
    forms: Type.Array(PokemonFormSummarySchema, {
      description: 'A list of forms this Pokémon can take on.',
      readOnly: true,
    }),
    game_indices: Type.Array(PokemonGameIndexSchema, {
      description: 'A list of game indices relevent to Pokémon item by generation.',
      readOnly: true,
    }),
    held_items: Type.Array(PokemonHeldItemSummarySchema, {
      description: 'A list of items this Pokémon may be holding when encountered.',
      readOnly: true,
    }),
    location_area_encounters: Type.String({
      description:
        'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
      readOnly: true,
    }),
    moves: Type.Array(PokemonMoveSchema, {
      description:
        'A list of moves along with learn methods and level details pertaining to specific version groups.',
      readOnly: true,
    }),
    species: PokemonSpeciesSummarySchema,
    sprites: PokemonSpritesSchema,
    cries: PokemonCriesSchema,
    stats: Type.Array(PokemonStatSchema, {
      description: 'A list of base stat values for this Pokémon.',
      readOnly: true,
    }),
    past_stats: Type.Array(PokemonPastStatSchema, {
      description: 'A list of details showing stats this pokémon had in previous generations',
      readOnly: true,
    }),
    types: Type.Array(PokemonTypeSchema, {
      description: 'A list of details showing types this Pokémon has.',
      readOnly: true,
    }),
    past_types: Type.Array(PokemonPastTypeSchema, {
      description: 'A list of details showing types this pokémon had in previous generations',
      readOnly: true,
    }),
  },
  { ref: 'PokemonDetail' },
)

export type PokemonDetail = Static<typeof PokemonDetailSchema>

export const PokemonDexEntrySchema = Type.Object(
  {
    entry_number: Type.Integer({ description: 'The index number within the Pokédex.' }),
    pokedex: PokedexSummarySchema,
  },
  { ref: 'PokemonDexEntry' },
)

export type PokemonDexEntry = Static<typeof PokemonDexEntrySchema>

export const PokemonEncounterDetailResponseSchema = Type.Object(
  {
    chance: Type.Integer({ description: 'Percent chance that this encounter will occur.' }),
    condition_values: Type.Array(EncounterConditionValueSummarySchema, {
      description: 'A list of condition values that must be in effect for this encounter to occur.',
    }),
    max_level: Type.Integer({
      description: 'The highest level the Pokémon could be encountered at.',
    }),
    method: EncounterMethodSummarySchema,
    min_level: Type.Integer({
      description: 'The lowest level the Pokémon could be encountered at.',
    }),
  },
  { ref: 'PokemonEncounterDetailResponse' },
)

export type PokemonEncounterDetailResponse = Static<typeof PokemonEncounterDetailResponseSchema>

export const PokemonEncounterVersionDetailResponseSchema = Type.Object(
  {
    version: VersionSummarySchema,
    max_chance: Type.Integer({ description: 'The total percentage of all encounter potential.' }),
    encounter_details: Type.Array(PokemonEncounterDetailResponseSchema, {
      description: 'A list of encounters and their specifics.',
    }),
  },
  { ref: 'PokemonEncounterVersionDetailResponse' },
)

export type PokemonEncounterVersionDetailResponse = Static<
  typeof PokemonEncounterVersionDetailResponseSchema
>

export const PokemonEncounterResponseSchema = Type.Object(
  {
    location_area: LocationAreaSummarySchema,
    version_details: Type.Array(PokemonEncounterVersionDetailResponseSchema, {
      description:
        'A list of versions and encounters with the referenced Pokémon that might happen.',
    }),
  },
  { ref: 'PokemonEncounterResponse' },
)

export type PokemonEncounterResponse = Static<typeof PokemonEncounterResponseSchema>

export const PokemonFormSpritesSchema = Type.Object(
  {
    front_default: Type.Union([
      Type.String({
        description: 'The default depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    front_shiny: Type.Union([
      Type.String({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
      Type.Null(),
    ]),
    front_female: Type.Union([
      Type.String({
        description: 'The female depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    front_shiny_female: Type.Union([
      Type.String({
        description: 'The shiny female depiction of this Pokémon from the front in battle.',
      }),
      Type.Null(),
    ]),
    back_default: Type.Union([
      Type.String({
        description: 'The default depiction of this Pokémon from the back in battle.',
      }),
      Type.Null(),
    ]),
    back_shiny: Type.Union([
      Type.String({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
      Type.Null(),
    ]),
    back_female: Type.Union([
      Type.String({ description: 'The female depiction of this Pokémon from the back in battle.' }),
      Type.Null(),
    ]),
    back_shiny_female: Type.Union([
      Type.String({
        description: 'The shiny female depiction of this Pokémon from the back in battle.',
      }),
      Type.Null(),
    ]),
    other: Type.Optional(PokemonSpritesOtherSchema),
    versions: Type.Optional(
      Type.Record(Type.String(), Type.Record(Type.String(), Type.Any()), {
        description: 'Sprites grouped by generation and game. Available keys vary by resource.',
      }),
    ),
  },
  { ref: 'PokemonFormSprites' },
)

export type PokemonFormSprites = Static<typeof PokemonFormSpritesSchema>

export const PokemonFormNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonFormName' },
)

export type PokemonFormName = Static<typeof PokemonFormNameSchema>

export const PokemonFormTypeSchema = Type.Object(
  {
    slot: Type.Integer({
      minimum: 1,
      maximum: 2,
      description: "The order the Pokémon's types are listed in.",
    }),
    type: TypeSummarySchema,
  },
  { ref: 'PokemonFormType' },
)

export type PokemonFormType = Static<typeof PokemonFormTypeSchema>

export const PokemonFormTriggerConditionSchema = Type.Object(
  {
    trigger: Type.String({ description: 'The trigger for this form change.' }),
    name: Type.Optional(
      Type.String({
        description:
          'The name of the required item, ability, or move. Only present for a resource-based trigger.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        format: 'uri',
        description:
          'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
      }),
    ),
    base_form: Type.Optional(PokemonFormSummarySchema),
  },
  { ref: 'PokemonFormTriggerCondition' },
)

export type PokemonFormTriggerCondition = Static<typeof PokemonFormTriggerConditionSchema>

export const PokemonFormFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      description:
        "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    }),
    language: LanguageSummarySchema,
    version: VersionSummarySchema,
  },
  { ref: 'PokemonFormFlavorText' },
)

export type PokemonFormFlavorText = Static<typeof PokemonFormFlavorTextSchema>

export const PokemonFormDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 32767,
          description:
            'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
        }),
        Type.Null(),
      ]),
    ),
    form_order: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description: "The order in which forms should be sorted within a species' forms.",
        }),
        Type.Null(),
      ]),
    ),
    is_default: Type.Optional(
      Type.Boolean({
        description: 'True for exactly one form used as the default for each Pokémon.',
      }),
    ),
    is_battle_only: Type.Optional(
      Type.Boolean({ description: 'Whether or not this form can only happen during battle.' }),
    ),
    is_mega: Type.Optional(
      Type.Boolean({ description: 'Whether or not this form requires mega evolution.' }),
    ),
    form_name: Type.String({ maxLength: 30, description: 'The name of this form.' }),
    pokemon: PokemonSummarySchema,
    sprites: PokemonFormSpritesSchema,
    version_group: VersionGroupSummarySchema,
    form_names: Type.Array(PokemonFormNameSchema, {
      description:
        'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
    names: Type.Array(PokemonFormNameSchema, {
      description:
        'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
    types: Type.Array(PokemonFormTypeSchema, {
      description: 'A list of details showing types this Pokémon form has.',
      readOnly: true,
    }),
    trigger_conditions: Type.Array(PokemonFormTriggerConditionSchema, {
      description:
        'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(PokemonFormFlavorTextSchema, {
      description: 'The flavor text of this form listed in different languages and versions.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonFormDetail' },
)

export type PokemonFormDetail = Static<typeof PokemonFormDetailSchema>

export const PokemonHabitatNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonHabitatName' },
)

export type PokemonHabitatName = Static<typeof PokemonHabitatNameSchema>

export const PokemonHabitatDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(PokemonHabitatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that can be found in this habitat.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonHabitatDetail' },
)

export type PokemonHabitatDetail = Static<typeof PokemonHabitatDetailSchema>

export const PokemonShapeAwesomeNameSchema = Type.Object(
  {
    awesome_name: Type.String({
      maxLength: 30,
      description: 'The localized "scientific" name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonShapeAwesomeName' },
)

export type PokemonShapeAwesomeName = Static<typeof PokemonShapeAwesomeNameSchema>

export const PokemonShapeNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonShapeName' },
)

export type PokemonShapeName = Static<typeof PokemonShapeNameSchema>

export const PokemonShapeDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    awesome_names: Type.Array(PokemonShapeAwesomeNameSchema, {
      description: 'The "scientific" name of this Pokémon shape listed in different languages.',
      readOnly: true,
    }),
    names: Type.Array(PokemonShapeNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon_species: Type.Array(PokemonSpeciesSummarySchema, {
      description: 'A list of the Pokémon species that have this shape.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonShapeDetail' },
)

export type PokemonShapeDetail = Static<typeof PokemonShapeDetailSchema>

export const PokemonSpeciesDescriptionSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        maxLength: 2000,
        description: 'The localized description for an API resource in a specific language.',
      }),
    ),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonSpeciesDescription' },
)

export type PokemonSpeciesDescription = Static<typeof PokemonSpeciesDescriptionSchema>

export const PokemonSpeciesNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonSpeciesName' },
)

export type PokemonSpeciesName = Static<typeof PokemonSpeciesNameSchema>

export const PokemonSpeciesPalParkEncounterSchema = Type.Object(
  {
    base_score: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 32767,
          description:
            'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
        }),
        Type.Null(),
      ]),
    ),
    rate: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'The base rate for encountering the referenced Pokémon in this pal park area.',
    }),
    area: PalParkAreaSummarySchema,
  },
  { ref: 'PokemonSpeciesPalParkEncounter' },
)

export type PokemonSpeciesPalParkEncounter = Static<typeof PokemonSpeciesPalParkEncounterSchema>

export const PokemonSpeciesFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      description:
        "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    }),
    language: LanguageSummarySchema,
    version: VersionSummarySchema,
  },
  { ref: 'PokemonSpeciesFlavorText' },
)

export type PokemonSpeciesFlavorText = Static<typeof PokemonSpeciesFlavorTextSchema>

export const PokemonSpeciesGenusSchema = Type.Object(
  {
    genus: Type.String({
      maxLength: 30,
      description: 'The localized genus for the referenced Pokémon species',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'PokemonSpeciesGenus' },
)

export type PokemonSpeciesGenus = Static<typeof PokemonSpeciesGenusSchema>

export const PokemonSpeciesVarietySchema = Type.Object(
  {
    is_default: Type.Boolean({ description: 'Whether this variety is the default variety.' }),
    pokemon: PokemonSummarySchema,
  },
  { ref: 'PokemonSpeciesVariety' },
)

export type PokemonSpeciesVariety = Static<typeof PokemonSpeciesVarietySchema>

export const PokemonSpeciesDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 32767,
          description:
            'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
        }),
        Type.Null(),
      ]),
    ),
    gender_rate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 8,
          description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
        }),
        Type.Null(),
      ]),
    ),
    capture_rate: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            'The base capture rate; up to 255. The higher the number, the easier the catch.',
        }),
        Type.Null(),
      ]),
    ),
    base_happiness: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
        }),
        Type.Null(),
      ]),
    ),
    is_baby: Type.Optional(Type.Boolean({ description: 'Whether or not this is a baby Pokémon.' })),
    is_legendary: Type.Optional(
      Type.Boolean({ description: 'Whether or not this is a legendary Pokémon.' }),
    ),
    is_mythical: Type.Optional(
      Type.Boolean({ description: 'Whether or not this is a mythical Pokémon.' }),
    ),
    hatch_counter: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: 0,
          maximum: 255,
          description:
            "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
        }),
        Type.Null(),
      ]),
    ),
    has_gender_differences: Type.Optional(
      Type.Boolean({ description: 'Whether or not this Pokémon has visual gender differences.' }),
    ),
    forms_switchable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not this Pokémon has multiple forms and can switch between them.',
      }),
    ),
    growth_rate: GrowthRateSummarySchema,
    pokedex_numbers: Type.Array(PokemonDexEntrySchema, {
      description:
        'A list of Pokedexes and the indexes reserved within them for this Pokémon species.',
      readOnly: true,
    }),
    egg_groups: Type.Array(EggGroupSummarySchema, {
      description: 'A list of egg groups this Pokémon species is a member of.',
      readOnly: true,
    }),
    color: PokemonColorSummarySchema,
    shape: PokemonShapeSummarySchema,
    evolves_from_species: Type.Union([PokemonSpeciesSummarySchema, Type.Null()], {
      description: 'The Pokémon species that evolves into this Pokemon_species.',
    }),
    evolution_chain: EvolutionChainSummarySchema,
    habitat: Type.Union([PokemonHabitatSummarySchema, Type.Null()], {
      description: 'The habitat this Pokémon species can be encountered in.',
    }),
    generation: GenerationSummarySchema,
    names: Type.Array(PokemonSpeciesNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pal_park_encounters: Type.Array(PokemonSpeciesPalParkEncounterSchema, {
      description: 'A list of encounters that can be had with this Pokémon species in pal park.',
      readOnly: true,
    }),
    form_descriptions: Type.Array(PokemonSpeciesDescriptionSchema, {
      description: 'Descriptions of different forms Pokémon take on within the Pokémon species.',
      readOnly: true,
    }),
    flavor_text_entries: Type.Array(PokemonSpeciesFlavorTextSchema, {
      description: 'A list of flavor text entries for this Pokémon species.',
      readOnly: true,
    }),
    genera: Type.Array(PokemonSpeciesGenusSchema, {
      description: 'The genus of this Pokémon species listed in multiple languages.',
      readOnly: true,
    }),
    varieties: Type.Array(PokemonSpeciesVarietySchema, {
      description: 'A list of the Pokémon that exist within this Pokémon species.',
      readOnly: true,
    }),
  },
  { ref: 'PokemonSpeciesDetail' },
)

export type PokemonSpeciesDetail = Static<typeof PokemonSpeciesDetailSchema>

export const RegionNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'RegionName' },
)

export type RegionName = Static<typeof RegionNameSchema>

export const RegionDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    locations: Type.Array(LocationSummarySchema, {
      description: 'A list of locations that can be found in this region.',
      readOnly: true,
    }),
    main_generation: Type.Union([GenerationSummarySchema, Type.Null()], {
      description: 'The generation this region was introduced in.',
      readOnly: true,
    }),
    names: Type.Array(RegionNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokedexes: Type.Array(PokedexSummarySchema, {
      description: 'A list of pokédexes that catalogue Pokémon in this region.',
      readOnly: true,
    }),
    version_groups: Type.Array(VersionGroupSummarySchema, {
      description: 'A list of version groups where this region can be visited.',
      readOnly: true,
    }),
  },
  { ref: 'RegionDetail' },
)

export type RegionDetail = Static<typeof RegionDetailSchema>

export const StatAffectingMovesSchema = Type.Object(
  {
    increase: Type.Array(MoveStatChangeSchema, {
      description: 'A list of moves and how they change the referenced stat.',
    }),
    decrease: Type.Array(MoveStatChangeSchema, {
      description: 'A list of moves and how they change the referenced stat.',
    }),
  },
  { ref: 'StatAffectingMoves' },
)

export type StatAffectingMoves = Static<typeof StatAffectingMovesSchema>

export const StatAffectingNaturesSchema = Type.Object(
  {
    increase: Type.Array(NatureSummarySchema, {
      description: 'A list of natures and how they change the referenced stat.',
    }),
    decrease: Type.Array(NatureSummarySchema, {
      description: 'A list of nature sand how they change the referenced stat.',
    }),
  },
  { ref: 'StatAffectingNatures' },
)

export type StatAffectingNatures = Static<typeof StatAffectingNaturesSchema>

export const StatNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'StatName' },
)

export type StatName = Static<typeof StatNameSchema>

export const StatDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    game_index: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'ID the games use for this stat.',
    }),
    is_battle_only: Type.Optional(
      Type.Boolean({ description: 'Whether this stat only exists within a battle.' }),
    ),
    affecting_moves: StatAffectingMovesSchema,
    affecting_natures: StatAffectingNaturesSchema,
    affecting_items: Type.Array(ItemSummarySchema, {
      description: 'Items that affect this stat, such as vitamins and battle items.',
      readOnly: true,
    }),
    characteristics: Type.Array(CharacteristicSummarySchema, {
      description:
        'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
      readOnly: true,
    }),
    move_damage_class: Type.Union([MoveDamageClassSummarySchema, Type.Null()], {
      description: 'The class of damage this stat is directly related to.',
    }),
    names: Type.Array(StatNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  },
  { ref: 'StatDetail' },
)

export type StatDetail = Static<typeof StatDetailSchema>

export const SuperContestEffectFlavorTextSchema = Type.Object(
  {
    flavor_text: Type.String({
      maxLength: 500,
      description: 'The localized flavor text for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'SuperContestEffectFlavorText' },
)

export type SuperContestEffectFlavorText = Static<typeof SuperContestEffectFlavorTextSchema>

export const SuperContestEffectDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    appeal: Type.Integer({
      minimum: 0,
      maximum: 32767,
      description: 'The level of appeal this super contest effect has.',
    }),
    flavor_text_entries: Type.Array(SuperContestEffectFlavorTextSchema, {
      description: 'The flavor text of this super contest effect listed in different languages.',
      readOnly: true,
    }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that have the effect when used in super contests.',
      readOnly: true,
    }),
  },
  { ref: 'SuperContestEffectDetail' },
)

export type SuperContestEffectDetail = Static<typeof SuperContestEffectDetailSchema>

export const TypeRelationshipsSchema = Type.Object(
  {
    no_damage_to: Type.Array(TypeSummarySchema, {
      description: 'A list of types this type has no effect on.',
    }),
    half_damage_to: Type.Array(TypeSummarySchema, {
      description: 'A list of types this type is not very effect against.',
    }),
    double_damage_to: Type.Array(TypeSummarySchema, {
      description: 'A list of types this type is very effect against.',
    }),
    no_damage_from: Type.Array(TypeSummarySchema, {
      description: 'A list of types that have no effect on this type.',
    }),
    half_damage_from: Type.Array(TypeSummarySchema, {
      description: 'A list of types that are not very effective against this type.',
    }),
    double_damage_from: Type.Array(TypeSummarySchema, {
      description: 'A list of types that are very effective against this type.',
    }),
  },
  { ref: 'TypeRelationships' },
)

export type TypeRelationships = Static<typeof TypeRelationshipsSchema>

export const TypePastRelationshipsSchema = Type.Object(
  { generation: GenerationSummarySchema, damage_relations: TypeRelationshipsSchema },
  { ref: 'TypePastRelationships' },
)

export type TypePastRelationships = Static<typeof TypePastRelationshipsSchema>

export const TypeGameIndexSchema = Type.Object(
  {
    game_index: Type.Integer({
      minimum: 0,
      maximum: 2147483647,
      description: 'The internal id of an API resource within game data.',
    }),
    generation: GenerationSummarySchema,
  },
  { ref: 'TypeGameIndex' },
)

export type TypeGameIndex = Static<typeof TypeGameIndexSchema>

export const TypeNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'TypeName' },
)

export type TypeName = Static<typeof TypeNameSchema>

export const TypePokemonSchema = Type.Object(
  {
    slot: Type.Integer({
      minimum: 1,
      maximum: 2,
      description: "The order the Pokémon's types are listed in.",
    }),
    pokemon: PokemonSummarySchema,
  },
  { ref: 'TypePokemon' },
)

export type TypePokemon = Static<typeof TypePokemonSchema>

export const TypeGameSpriteSchema = Type.Object(
  {
    name_icon: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL of the icon displaying the type name in this game, or null if unavailable.',
        }),
        Type.Null(),
      ]),
    ),
    symbol_icon: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The URL of the type symbol icon in this game, or null if unavailable.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'TypeGameSprite' },
)

export type TypeGameSprite = Static<typeof TypeGameSpriteSchema>

export const TypeDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    damage_relations: TypeRelationshipsSchema,
    past_damage_relations: Type.Array(TypePastRelationshipsSchema, {
      description:
        'A list of details of how effective this type was toward others and vice versa in previous generations',
      readOnly: true,
    }),
    game_indices: Type.Array(TypeGameIndexSchema, {
      description: 'A list of game indices relevent to this item by generation.',
      readOnly: true,
    }),
    generation: GenerationSummarySchema,
    move_damage_class: Type.Union([MoveDamageClassSummarySchema, Type.Null()], {
      description: 'The class of damage inflicted by this type.',
    }),
    names: Type.Array(TypeNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    pokemon: Type.Array(TypePokemonSchema, {
      description: 'A list of details of Pokémon that have this type.',
      readOnly: true,
    }),
    moves: Type.Array(MoveSummarySchema, {
      description: 'A list of moves that have this type.',
      readOnly: true,
    }),
    sprites: Type.Record(Type.String(), Type.Record(Type.String(), TypeGameSpriteSchema), {
      description:
        'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
      readOnly: true,
    }),
  },
  { ref: 'TypeDetail', description: 'Serializer for the Type resource' },
)

export type TypeDetail = Static<typeof TypeDetailSchema>

export const VersionNameSchema = Type.Object(
  {
    name: Type.String({
      maxLength: 200,
      description: 'The localized name for an API resource in a specific language.',
    }),
    language: LanguageSummarySchema,
  },
  { ref: 'VersionName' },
)

export type VersionName = Static<typeof VersionNameSchema>

export const VersionDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    names: Type.Array(VersionNameSchema, {
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
    version_group: VersionGroupSummarySchema,
  },
  {
    ref: 'VersionDetail',
    description:
      "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
  },
)

export type VersionDetail = Static<typeof VersionDetailSchema>

export const VersionGroupDetailSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The identifier for this resource.', readOnly: true }),
    name: Type.String({ maxLength: 200, description: 'The name for this resource.' }),
    order: Type.Optional(
      Type.Union([
        Type.Integer({
          minimum: -1,
          maximum: 32767,
          description:
            'Order for sorting. Almost by date of release, except similar versions are grouped together.',
        }),
        Type.Null(),
      ]),
    ),
    generation: GenerationSummarySchema,
    move_learn_methods: Type.Array(MoveLearnMethodSummarySchema, {
      description: 'A list of methods in which Pokémon can learn moves in this version group.',
      readOnly: true,
    }),
    pokedexes: Type.Array(PokedexSummarySchema, {
      description: 'A list of Pokédexes introduces in this version group.',
      readOnly: true,
    }),
    regions: Type.Array(RegionSummarySchema, {
      description: 'A list of regions that can be visited in this version group.',
      readOnly: true,
    }),
    versions: Type.Array(VersionSummarySchema, {
      description: 'The versions this version group owns.',
      readOnly: true,
    }),
  },
  { ref: 'VersionGroupDetail' },
)

export type VersionGroupDetail = Static<typeof VersionGroupDetailSchema>
