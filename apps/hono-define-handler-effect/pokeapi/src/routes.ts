import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const VersionGroupSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type VersionGroupSummary = Schema.Schema.Type<typeof VersionGroupSummarySchema>

export const LanguageSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type LanguageSummary = Schema.Schema.Type<typeof LanguageSummarySchema>

export const AbilityChangeEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type AbilityChangeEffectText = Schema.Schema.Type<typeof AbilityChangeEffectTextSchema>

export const AbilityChangeSchema = Schema.Struct({
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which the previous effect of this ability originated.',
  }),
  effect_entries: Schema.Array(AbilityChangeEffectTextSchema).annotate({
    description: 'The previous effect of this ability listed in different languages.',
    readOnly: true,
  }),
})

export type AbilityChange = Schema.Schema.Type<typeof AbilityChangeSchema>

export const GenerationSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type GenerationSummary = Schema.Schema.Type<typeof GenerationSummarySchema>

export const AbilityNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type AbilityName = Schema.Schema.Type<typeof AbilityNameSchema>

export const AbilityEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type AbilityEffectText = Schema.Schema.Type<typeof AbilityEffectTextSchema>

export const AbilityFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.annotate({
    description: 'The localized name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({
    description: 'The language this text resource is in.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group that uses this flavor text.',
  }),
})

export type AbilityFlavorText = Schema.Schema.Type<typeof AbilityFlavorTextSchema>

export const PokemonSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonSummary = Schema.Schema.Type<typeof PokemonSummarySchema>

export const AbilityPokemonDetailSchema = Schema.Struct({
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this a hidden ability for the referenced Pokémon.',
    }),
  ),
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  ).annotate({
    description:
      "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
  }),
  pokemon: PokemonSummarySchema.annotate({
    description: 'The Pokémon this ability could belong to.',
  }),
})

export type AbilityPokemonDetail = Schema.Schema.Type<typeof AbilityPokemonDetailSchema>

export const AbilityDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  is_main_series: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this ability originated in the main series of the video games.',
    }),
  ),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation this ability originated in.',
  }),
  names: Schema.Array(AbilityNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  effect_entries: Schema.Array(AbilityEffectTextSchema).annotate({
    description: 'The effect of this ability listed in different languages.',
    readOnly: true,
  }),
  effect_changes: Schema.Array(AbilityChangeSchema).annotate({
    description: 'The list of previous effects this ability has had across version groups.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(AbilityFlavorTextSchema).annotate({
    description: 'The flavor text of this ability listed in different languages.',
    readOnly: true,
  }),
  pokemon: Schema.Array(AbilityPokemonDetailSchema).annotate({
    description: 'A list of Pokémon that could potentially have this ability.',
    readOnly: true,
  }),
})

export type AbilityDetail = Schema.Schema.Type<typeof AbilityDetailSchema>

export const AbilitySummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type AbilitySummary = Schema.Schema.Type<typeof AbilitySummarySchema>

export const BerryFirmnessSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type BerryFirmnessSummary = Schema.Schema.Type<typeof BerryFirmnessSummarySchema>

export const BerryFlavorSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type BerryFlavorSummary = Schema.Schema.Type<typeof BerryFlavorSummarySchema>

export const BerryFlavorMapSchema = Schema.Struct({
  potency: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'How powerful the referenced flavor is for this berry.' }),
  flavor: BerryFlavorSummarySchema.annotate({ description: 'The referenced berry flavor.' }),
})

export type BerryFlavorMap = Schema.Schema.Type<typeof BerryFlavorMapSchema>

export const ItemSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ItemSummary = Schema.Schema.Type<typeof ItemSummarySchema>

export const TypeSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type TypeSummary = Schema.Schema.Type<typeof TypeSummarySchema>

export const BerryDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  growth_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
    }),
  ),
  max_harvest: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(15),
      ),
    ).annotate({
      description:
        'The maximum number of these berries that can grow on one tree in Generation IV.',
    }),
  ),
  natural_gift_power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The power of the move "Natural Gift" when used with this Berry.' }),
  ),
  size: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The size of this Berry, in millimeters.' }),
  ),
  smoothness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(20),
        Schema.isLessThanOrEqualTo(60),
      ),
    ).annotate({
      description: 'The smoothness of this Berry, used in making Pokéblocks or Poffins.',
    }),
  ),
  soil_dryness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(4),
        Schema.isLessThanOrEqualTo(35),
      ),
    ).annotate({
      description:
        'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
    }),
  ),
  firmness: Schema.Union([BerryFirmnessSummarySchema, Schema.Null]).annotate({
    description: 'The firmness of this berry, used in making Pokéblocks or Poffins.',
  }),
  flavors: Schema.Array(BerryFlavorMapSchema).annotate({
    description:
      'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
    readOnly: true,
  }),
  item: ItemSummarySchema.annotate({
    description:
      'Berries are actually items. This is a reference to the item specific data for this berry.',
  }),
  natural_gift_type: Schema.Union([TypeSummarySchema, Schema.Null]).annotate({
    description: 'The type inherited by "Natural Gift" when used with this Berry.',
  }),
})

export type BerryDetail = Schema.Schema.Type<typeof BerryDetailSchema>

export const BerrySummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type BerrySummary = Schema.Schema.Type<typeof BerrySummarySchema>

export const BerryFirmnessNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type BerryFirmnessName = Schema.Schema.Type<typeof BerryFirmnessNameSchema>

export const BerryFirmnessDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  berries: Schema.Array(BerrySummarySchema).annotate({
    description: 'A list of the berries with this firmness.',
    readOnly: true,
  }),
  names: Schema.Array(BerryFirmnessNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type BerryFirmnessDetail = Schema.Schema.Type<typeof BerryFirmnessDetailSchema>

export const BerryFlavorBerryMapSchema = Schema.Struct({
  potency: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'How powerful the referenced flavor is for this berry.' }),
  berry: BerrySummarySchema.annotate({ description: 'The berry with the referenced flavor.' }),
})

export type BerryFlavorBerryMap = Schema.Schema.Type<typeof BerryFlavorBerryMapSchema>

export const ContestTypeSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ContestTypeSummary = Schema.Schema.Type<typeof ContestTypeSummarySchema>

export const BerryFlavorNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type BerryFlavorName = Schema.Schema.Type<typeof BerryFlavorNameSchema>

export const BerryFlavorDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  berries: Schema.Array(BerryFlavorBerryMapSchema).annotate({
    description: 'A list of the berries with this flavor.',
    readOnly: true,
  }),
  contest_type: ContestTypeSummarySchema.annotate({
    description: 'The contest type that correlates with this berry flavor.',
  }),
  names: Schema.Array(BerryFlavorNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type BerryFlavorDetail = Schema.Schema.Type<typeof BerryFlavorDetailSchema>

export const CharacteristicDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type CharacteristicDescription = Schema.Schema.Type<typeof CharacteristicDescriptionSchema>

export const StatSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type StatSummary = Schema.Schema.Type<typeof StatSummarySchema>

export const CharacteristicDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  gene_modulo: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The remainder of the highest stat/IV divided by 5.',
  }),
  possible_values: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
    description:
      'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
    readOnly: true,
  }),
  highest_stat: StatSummarySchema.annotate({
    description: 'The stat which results in this characteristic.',
  }),
  descriptions: Schema.Array(CharacteristicDescriptionSchema).annotate({
    description: 'The descriptions of this characteristic listed in different languages.',
    readOnly: true,
  }),
})

export type CharacteristicDetail = Schema.Schema.Type<typeof CharacteristicDetailSchema>

export const CharacteristicSummarySchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type CharacteristicSummary = Schema.Schema.Type<typeof CharacteristicSummarySchema>

export const ContestEffectEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type ContestEffectEffectText = Schema.Schema.Type<typeof ContestEffectEffectTextSchema>

export const ContestEffectFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ContestEffectFlavorText = Schema.Schema.Type<typeof ContestEffectFlavorTextSchema>

export const ContestEffectDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  appeal: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'The base number of hearts the user of this move gets.' }),
  jam: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: "The base number of hearts the user's opponent loses." }),
  effect_entries: Schema.Array(ContestEffectEffectTextSchema).annotate({
    description: 'The result of this contest effect listed in different languages.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(ContestEffectFlavorTextSchema).annotate({
    description: 'The flavor text of this contest effect listed in different languages.',
    readOnly: true,
  }),
})

export type ContestEffectDetail = Schema.Schema.Type<typeof ContestEffectDetailSchema>

export const ContestEffectSummarySchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ContestEffectSummary = Schema.Schema.Type<typeof ContestEffectSummarySchema>

export const ContestTypeNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this contest.' }),
  color: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({ description: "The color associated with this contest's name." }),
  language: LanguageSummarySchema.annotate({ description: 'The language that this name is in.' }),
})

export type ContestTypeName = Schema.Schema.Type<typeof ContestTypeNameSchema>

export const ContestTypeDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  berry_flavor: BerryFlavorSummarySchema.annotate({
    description: 'The berry flavor that correlates with this contest type.',
    readOnly: true,
  }),
  names: Schema.Array(ContestTypeNameSchema).annotate({
    description: 'The name of this contest type listed in different languages.',
    readOnly: true,
  }),
})

export type ContestTypeDetail = Schema.Schema.Type<typeof ContestTypeDetailSchema>

export const CurrencyNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type CurrencyName = Schema.Schema.Type<typeof CurrencyNameSchema>

export const CurrencyDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(CurrencyNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type CurrencyDetail = Schema.Schema.Type<typeof CurrencyDetailSchema>

export const CurrencySummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type CurrencySummary = Schema.Schema.Type<typeof CurrencySummarySchema>

export const EggGroupNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EggGroupName = Schema.Schema.Type<typeof EggGroupNameSchema>

export const PokemonSpeciesSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonSpeciesSummary = Schema.Schema.Type<typeof PokemonSpeciesSummarySchema>

export const EggGroupDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(EggGroupNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of all Pokémon species that are members of this egg group.',
    readOnly: true,
  }),
})

export type EggGroupDetail = Schema.Schema.Type<typeof EggGroupDetailSchema>

export const EggGroupSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EggGroupSummary = Schema.Schema.Type<typeof EggGroupSummarySchema>

export const EncounterConditionValueSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EncounterConditionValueSummary = Schema.Schema.Type<
  typeof EncounterConditionValueSummarySchema
>

export const EncounterConditionNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EncounterConditionName = Schema.Schema.Type<typeof EncounterConditionNameSchema>

export const EncounterConditionDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  values: Schema.Array(EncounterConditionValueSummarySchema).annotate({
    description: 'A list of possible values for this encounter condition.',
    readOnly: true,
  }),
  names: Schema.Array(EncounterConditionNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type EncounterConditionDetail = Schema.Schema.Type<typeof EncounterConditionDetailSchema>

export const EncounterConditionSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EncounterConditionSummary = Schema.Schema.Type<typeof EncounterConditionSummarySchema>

export const EncounterConditionValueNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EncounterConditionValueName = Schema.Schema.Type<
  typeof EncounterConditionValueNameSchema
>

export const EncounterConditionValueDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  condition: EncounterConditionSummarySchema.annotate({
    description: 'The condition this encounter condition value pertains to.',
  }),
  names: Schema.Array(EncounterConditionValueNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type EncounterConditionValueDetail = Schema.Schema.Type<
  typeof EncounterConditionValueDetailSchema
>

export const EncounterMethodNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EncounterMethodName = Schema.Schema.Type<typeof EncounterMethodNameSchema>

export const EncounterMethodDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'A good value for sorting.' }),
  ),
  names: Schema.Array(EncounterMethodNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type EncounterMethodDetail = Schema.Schema.Type<typeof EncounterMethodDetailSchema>

export const EncounterMethodSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EncounterMethodSummary = Schema.Schema.Type<typeof EncounterMethodSummarySchema>

export const EncounterPokemonDetailSchema = Schema.Struct({
  min_perfect_ivs: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(6),
      ),
    ).annotate({ description: 'The minimum number of perfect IVs, or null if unspecified.' }),
  ),
  always_shiny: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the encountered Pokémon is always shiny.' }),
  ),
  never_shiny: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the encountered Pokémon can never be shiny.' }),
  ),
  is_alpha: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the encountered Pokémon is an alpha Pokémon.',
    }),
  ),
})

export type EncounterPokemonDetail = Schema.Schema.Type<typeof EncounterPokemonDetailSchema>

export const EvolutionTriggerSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EvolutionTriggerSummary = Schema.Schema.Type<typeof EvolutionTriggerSummarySchema>

export const MoveSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveSummary = Schema.Schema.Type<typeof MoveSummarySchema>

export const LocationSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type LocationSummary = Schema.Schema.Type<typeof LocationSummarySchema>

export const RegionSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type RegionSummary = Schema.Schema.Type<typeof RegionSummarySchema>

export const PokemonFormSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonFormSummary = Schema.Schema.Type<typeof PokemonFormSummarySchema>

export const NatureSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type NatureSummary = Schema.Schema.Type<typeof NatureSummarySchema>

export const EvolutionVariableSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EvolutionVariableSummary = Schema.Schema.Type<typeof EvolutionVariableSummarySchema>

export const EvolutionConditionExpressionSchema = Schema.Struct({
  expression: Schema.String.annotate({
    description:
      "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
  }),
  percentage_chance: Schema.NullOr(Schema.Number).annotate({
    description: 'Percentage chance of evolution under this condition (0-100)',
  }),
  variables: Schema.Array(EvolutionVariableSummarySchema).annotate({
    description: 'Evolution variables referenced in the expression',
  }),
})

export type EvolutionConditionExpression = Schema.Schema.Type<
  typeof EvolutionConditionExpressionSchema
>

export const PokemonEvolutionSchema = Schema.Struct({
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which these evolution requirements apply.',
  }),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
    }),
  ),
  item: Schema.Union([ItemSummarySchema, Schema.Null]).annotate({
    description: 'The item required to cause evolution this into Pokémon species.',
  }),
  trigger: EvolutionTriggerSummarySchema.annotate({
    description: 'The type of event that triggers evolution into this Pokémon species.',
  }),
  gender: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
    }),
  ),
  held_item: Schema.Union([ItemSummarySchema, Schema.Null]).annotate({
    description:
      'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
  }),
  known_move: Schema.Union([MoveSummarySchema, Schema.Null]).annotate({
    description:
      'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  known_move_type: Schema.Union([TypeSummarySchema, Schema.Null]).annotate({
    description:
      'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  location: Schema.Union([LocationSummarySchema, Schema.Null]).annotate({
    description: 'The location the evolution must be triggered at.',
  }),
  min_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  ),
  min_happiness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description:
        'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  ),
  min_beauty: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description:
        'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  ),
  min_affection: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description:
        'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  ),
  near_special_rock: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
    }),
  ),
  needs_multiplayer: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
    }),
  ),
  needs_overworld_rain: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
    }),
  ),
  party_species: Schema.Union([PokemonSpeciesSummarySchema, Schema.Null]).annotate({
    description:
      'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
  }),
  party_type: Schema.Union([TypeSummarySchema, Schema.Null]).annotate({
    description:
      'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
  }),
  relative_physical_stats: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(1),
      ),
    ).annotate({
      description:
        "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
    }),
  ),
  time_of_day: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 10, {
        expected: 'a string of at most 10 characters',
      }),
    ).annotate({ description: 'The required time of day. Day or night.' }),
  ),
  trade_species: Schema.Union([PokemonSpeciesSummarySchema, Schema.Null]).annotate({
    description: 'Pokémon species for which this one must be traded.',
  }),
  turn_upside_down: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
    }),
  ),
  region: Schema.Union([RegionSummarySchema, Schema.Null]).annotate({
    description: 'The required region in which this evolution can occur.',
  }),
  required_pokemon_form: Schema.Union([PokemonFormSummarySchema, Schema.Null]).annotate({
    description: 'The Pokémon form required before evolving, or null if unrestricted.',
  }),
  evolved_pokemon_form: Schema.Union([PokemonFormSummarySchema, Schema.Null]).annotate({
    description: 'The Pokémon form produced by this evolution, or null if unspecified.',
  }),
  used_move: Schema.Union([MoveSummarySchema, Schema.Null]).annotate({
    description:
      'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
  }),
  min_move_count: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
    }),
  ),
  min_steps: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
    }),
  ),
  min_damage_taken: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
  ),
  allowed_natures: Schema.NullOr(Schema.Array(NatureSummarySchema)).annotate({
    description: 'The natures that allow this evolution, or null if unrestricted.',
    readOnly: true,
  }),
  condition_expression: Schema.Union([EvolutionConditionExpressionSchema, Schema.Null]).annotate({
    description:
      'An additional evolution condition expressed in reverse Polish notation, or null if none.',
    readOnly: true,
  }),
})

export type PokemonEvolution = Schema.Schema.Type<typeof PokemonEvolutionSchema>

type EvolutionChainLinkType = {
  is_baby: boolean
  species: Schema.Schema.Type<typeof PokemonSpeciesSummarySchema>
  evolution_details: readonly Schema.Schema.Type<typeof PokemonEvolutionSchema>[]
  evolves_to: readonly EvolutionChainLinkType[]
}

export const EvolutionChainLinkSchema: Schema.Codec<EvolutionChainLinkType, unknown> =
  Schema.Struct({
    is_baby: Schema.Boolean.annotate({
      description:
        'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
    }),
    species: PokemonSpeciesSummarySchema.annotate({
      description: 'The Pokémon species at this point in the evolution chain.',
    }),
    evolution_details: Schema.Array(PokemonEvolutionSchema).annotate({
      description:
        'All details regarding the specific details of the referenced Pokémon species evolution.',
    }),
    evolves_to: Schema.Array(Schema.suspend(() => EvolutionChainLinkSchema)).annotate({
      description: 'A List of chain objects.',
      readOnly: true,
    }),
  })

export type EvolutionChainLink = Schema.Schema.Type<typeof EvolutionChainLinkSchema>

export const EvolutionChainDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  baby_trigger_item: Schema.Union([ItemSummarySchema, Schema.Null]).annotate({
    description:
      'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
  }),
  chain: EvolutionChainLinkSchema.annotate({
    description:
      'The base chain link object. Each link contains evolution details for a Pokémon in the chain. Each link references the next Pokémon in the natural evolution order.',
    readOnly: true,
  }),
})

export type EvolutionChainDetail = Schema.Schema.Type<typeof EvolutionChainDetailSchema>

export const EvolutionChainSummarySchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type EvolutionChainSummary = Schema.Schema.Type<typeof EvolutionChainSummarySchema>

export const EvolutionTriggerNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EvolutionTriggerName = Schema.Schema.Type<typeof EvolutionTriggerNameSchema>

export const EvolutionTriggerDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(EvolutionTriggerNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of pokemon species that result from this evolution trigger.',
    readOnly: true,
  }),
})

export type EvolutionTriggerDetail = Schema.Schema.Type<typeof EvolutionTriggerDetailSchema>

export const EvolutionVariableDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EvolutionVariableDescription = Schema.Schema.Type<
  typeof EvolutionVariableDescriptionSchema
>

export const EvolutionVariableNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type EvolutionVariableName = Schema.Schema.Type<typeof EvolutionVariableNameSchema>

export const EvolutionVariableDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  symbol: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({
    description: 'The symbol used for this variable in evolution condition expressions.',
  }),
  data_type: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The data type of this variable.' }),
  ),
  source: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ).annotate({ description: 'The source of the variable value.' }),
  ),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which this variable was introduced.',
  }),
  names: Schema.Array(EvolutionVariableNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  descriptions: Schema.Array(EvolutionVariableDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type EvolutionVariableDetail = Schema.Schema.Type<typeof EvolutionVariableDetailSchema>

export const ExperienceSchema = Schema.Struct({
  level: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'The level gained.' }),
  experience: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The amount of experience required to reach the referenced level.' }),
})

export type Experience = Schema.Schema.Type<typeof ExperienceSchema>

export const GenderPokemonSpeciesSchema = Schema.Struct({
  rate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
  }),
  pokemon_species: PokemonSpeciesSummarySchema.annotate({
    description: 'A Pokémon species that can be the referenced gender.',
  }),
})

export type GenderPokemonSpecies = Schema.Schema.Type<typeof GenderPokemonSpeciesSchema>

export const GenderDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  pokemon_species_details: Schema.Array(GenderPokemonSpeciesSchema).annotate({
    description:
      'A list of Pokémon species that can be this gender and how likely it is that they will be.',
    readOnly: true,
  }),
  required_for_evolution: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description:
      'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
    readOnly: true,
  }),
})

export type GenderDetail = Schema.Schema.Type<typeof GenderDetailSchema>

export const GenderSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type GenderSummary = Schema.Schema.Type<typeof GenderSummarySchema>

export const GenerationNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type GenerationName = Schema.Schema.Type<typeof GenerationNameSchema>

export const GenerationDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  abilities: Schema.Array(AbilitySummarySchema).annotate({
    description: 'A list of abilities that were introduced in this generation.',
    readOnly: true,
  }),
  main_region: RegionSummarySchema.annotate({
    description: 'The main region travelled in this generation.',
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that were introduced in this generation.',
    readOnly: true,
  }),
  names: Schema.Array(GenerationNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of Pokémon species that were introduced in this generation.',
    readOnly: true,
  }),
  types: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types that were introduced in this generation.',
    readOnly: true,
  }),
  version_groups: Schema.Array(VersionGroupSummarySchema).annotate({
    description: 'A list of version groups that were introduced in this generation.',
    readOnly: true,
  }),
})

export type GenerationDetail = Schema.Schema.Type<typeof GenerationDetailSchema>

export const GrowthRateDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type GrowthRateDescription = Schema.Schema.Type<typeof GrowthRateDescriptionSchema>

export const GrowthRateDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  formula: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'The formula used to calculate the rate at which the Pokémon species gains level.',
  }),
  descriptions: Schema.Array(GrowthRateDescriptionSchema).annotate({
    description: 'The descriptions of this characteristic listed in different languages.',
    readOnly: true,
  }),
  levels: Schema.Array(ExperienceSchema).annotate({
    description:
      'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of Pokémon species that gain levels at this growth rate.',
    readOnly: true,
  }),
})

export type GrowthRateDetail = Schema.Schema.Type<typeof GrowthRateDetailSchema>

export const GrowthRateSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type GrowthRateSummary = Schema.Schema.Type<typeof GrowthRateSummarySchema>

export const ItemAttributeDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemAttributeDescription = Schema.Schema.Type<typeof ItemAttributeDescriptionSchema>

export const ItemAttributeNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemAttributeName = Schema.Schema.Type<typeof ItemAttributeNameSchema>

export const ItemAttributeDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  descriptions: Schema.Array(ItemAttributeDescriptionSchema).annotate({
    description: 'The description of this item attribute listed in different languages.',
    readOnly: true,
  }),
  items: Schema.Array(ItemSummarySchema).annotate({
    description: 'A list of items that have this attribute.',
    readOnly: true,
  }),
  names: Schema.Array(ItemAttributeNameSchema).annotate({
    description: 'The name of this item attribute listed in different languages.',
    readOnly: true,
  }),
})

export type ItemAttributeDetail = Schema.Schema.Type<typeof ItemAttributeDetailSchema>

export const ItemAttributeSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ItemAttributeSummary = Schema.Schema.Type<typeof ItemAttributeSummarySchema>

export const ItemCategoryNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemCategoryName = Schema.Schema.Type<typeof ItemCategoryNameSchema>

export const ItemPocketSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ItemPocketSummary = Schema.Schema.Type<typeof ItemPocketSummarySchema>

export const ItemCategoryDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  items: Schema.Array(ItemSummarySchema).annotate({
    description: 'A list of items that are a part of this category.',
    readOnly: true,
  }),
  names: Schema.Array(ItemCategoryNameSchema).annotate({
    description: 'The name of this item category listed in different languages.',
    readOnly: true,
  }),
  pocket: ItemPocketSummarySchema.annotate({
    description: 'The pocket items in this category would be put in.',
  }),
})

export type ItemCategoryDetail = Schema.Schema.Type<typeof ItemCategoryDetailSchema>

export const ItemCategorySummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ItemCategorySummary = Schema.Schema.Type<typeof ItemCategorySummarySchema>

export const ItemFlingEffectSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type ItemFlingEffectSummary = Schema.Schema.Type<typeof ItemFlingEffectSummarySchema>

export const ItemEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type ItemEffectText = Schema.Schema.Type<typeof ItemEffectTextSchema>

export const ItemFlavorTextSchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group which uses this flavor text.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemFlavorText = Schema.Schema.Type<typeof ItemFlavorTextSchema>

export const ItemGameIndexSchema = Schema.Struct({
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation relevent to this game index.',
  }),
})

export type ItemGameIndex = Schema.Schema.Type<typeof ItemGameIndexSchema>

export const ItemPriceSchema = Schema.Struct({
  purchase_price: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: 'The purchase price in this currency and version group, or null if unavailable.',
    }),
  ),
  sell_price: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ).annotate({
      description: 'The sell price in this currency and version group, or null if unavailable.',
    }),
  ),
  currency: CurrencySummarySchema.annotate({ description: 'The currency used for this price.' }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group to which this price applies.',
  }),
})

export type ItemPrice = Schema.Schema.Type<typeof ItemPriceSchema>

export const ItemNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemName = Schema.Schema.Type<typeof ItemNameSchema>

export const VersionSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type VersionSummary = Schema.Schema.Type<typeof VersionSummarySchema>

export const PokemonHeldItemVersionSchema = Schema.Struct({
  rarity: Schema.Number.check(Schema.isInt()).annotate({
    description: 'How often the item is held.',
  }),
  version: VersionSummarySchema.annotate({ description: 'The version in which the item is held.' }),
})

export type PokemonHeldItemVersion = Schema.Schema.Type<typeof PokemonHeldItemVersionSchema>

export const PokemonHeldItemSchema = Schema.Struct({
  pokemon: PokemonSummarySchema.annotate({ description: 'The Pokémon that holds this item.' }),
  version_details: Schema.Array(PokemonHeldItemVersionSchema).annotate({
    description: 'The details for the version that this item is held in by the Pokémon.',
  }),
})

export type PokemonHeldItem = Schema.Schema.Type<typeof PokemonHeldItemSchema>

export const ItemSpritesSchema = Schema.Struct({
  default: Schema.NullOr(Schema.String).annotate({
    description: 'The default depiction of this item.',
  }),
})

export type ItemSprites = Schema.Schema.Type<typeof ItemSpritesSchema>

export const MachineSummarySchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MachineSummary = Schema.Schema.Type<typeof MachineSummarySchema>

export const ItemMachineSchema = Schema.Struct({
  machine: MachineSummarySchema.annotate({
    description: 'The machine that teaches a move from an item.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group of this specific machine.',
  }),
})

export type ItemMachine = Schema.Schema.Type<typeof ItemMachineSchema>

export const ItemDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  fling_power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(130),
      ),
    ).annotate({ description: 'The power of the move Fling when used with this item.' }),
  ),
  fling_effect: Schema.Union([ItemFlingEffectSummarySchema, Schema.Null]).annotate({
    description: 'The effect of the move Fling when used with this item.',
  }),
  attributes: Schema.Array(ItemAttributeSummarySchema).annotate({
    description: 'A list of attributes this item has.',
    readOnly: true,
  }),
  category: ItemCategorySummarySchema.annotate({
    description: 'The category of items this item falls into.',
  }),
  effect_entries: Schema.Array(ItemEffectTextSchema).annotate({
    description: 'The effect of this ability listed in different languages.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(ItemFlavorTextSchema).annotate({
    description: 'The flavor text of this ability listed in different languages.',
    readOnly: true,
  }),
  game_indices: Schema.Array(ItemGameIndexSchema).annotate({
    description: 'A list of game indices relevent to this item by generation.',
    readOnly: true,
  }),
  prices: Schema.Array(ItemPriceSchema).annotate({
    description:
      'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
    readOnly: true,
  }),
  names: Schema.Array(ItemNameSchema).annotate({
    description: 'The name of this item listed in different languages.',
    readOnly: true,
  }),
  held_by_pokemon: Schema.Array(PokemonHeldItemSchema).annotate({
    description: 'A list of Pokémon that might be found in the wild holding this item.',
    readOnly: true,
  }),
  sprites: ItemSpritesSchema.annotate({
    description: 'A set of sprites used to depict this item in the game.',
    readOnly: true,
  }),
  baby_trigger_for: Schema.Union([EvolutionChainSummarySchema, Schema.Null]).annotate({
    description: 'An evolution chain this item requires to produce a bay during mating.',
    readOnly: true,
  }),
  machines: Schema.Array(ItemMachineSchema).annotate({
    description: 'A list of the machines related to this item.',
    readOnly: true,
  }),
})

export type ItemDetail = Schema.Schema.Type<typeof ItemDetailSchema>

export const ItemFlingEffectEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type ItemFlingEffectEffectText = Schema.Schema.Type<typeof ItemFlingEffectEffectTextSchema>

export const ItemFlingEffectDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  effect_entries: Schema.Array(ItemFlingEffectEffectTextSchema).annotate({
    description: 'The result of this fling effect listed in different languages.',
    readOnly: true,
  }),
  items: Schema.Array(ItemSummarySchema).annotate({
    description: 'A list of items that have this fling effect.',
    readOnly: true,
  }),
})

export type ItemFlingEffectDetail = Schema.Schema.Type<typeof ItemFlingEffectDetailSchema>

export const ItemPocketNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type ItemPocketName = Schema.Schema.Type<typeof ItemPocketNameSchema>

export const ItemPocketDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  categories: Schema.Array(ItemCategorySummarySchema).annotate({
    description: 'A list of item categories that are relevant to this item pocket.',
    readOnly: true,
  }),
  names: Schema.Array(ItemPocketNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type ItemPocketDetail = Schema.Schema.Type<typeof ItemPocketDetailSchema>

export const LanguageNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type LanguageName = Schema.Schema.Type<typeof LanguageNameSchema>

export const LanguageDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  official: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the games are published in this language.',
    }),
  ),
  iso639: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 10, {
      expected: 'a string of at most 10 characters',
    }),
  ).annotate({
    description:
      'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
  }),
  iso3166: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2, {
      expected: 'a string of at most 2 characters',
    }),
  ).annotate({
    description:
      'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
  }),
  names: Schema.Array(LanguageNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type LanguageDetail = Schema.Schema.Type<typeof LanguageDetailSchema>

export const LocationAreaEncounterVersionDetailSchema = Schema.Struct({
  rate: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The chance of an encounter to occur.',
  }),
  version: VersionSummarySchema.annotate({
    description: 'The version of the game in which the encounter can occur with the given chance.',
  }),
})

export type LocationAreaEncounterVersionDetail = Schema.Schema.Type<
  typeof LocationAreaEncounterVersionDetailSchema
>

export const LocationAreaEncounterRateSchema = Schema.Struct({
  encounter_method: EncounterMethodSummarySchema.annotate({
    description: 'The method in which Pokémon may be encountered in an area..',
  }),
  version_details: Schema.Array(LocationAreaEncounterVersionDetailSchema).annotate({
    description: 'The chance of the encounter to occur on a version of the game.',
  }),
})

export type LocationAreaEncounterRate = Schema.Schema.Type<typeof LocationAreaEncounterRateSchema>

export const LocationAreaNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type LocationAreaName = Schema.Schema.Type<typeof LocationAreaNameSchema>

export const LocationAreaEncounterDetailSchema = Schema.Struct({
  min_level: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The lowest level the Pokémon could be encountered at.',
  }),
  max_level: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The highest level the Pokémon could be encountered at.',
  }),
  chance: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Percent chance that this encounter will occur.' }),
  method: Schema.optionalKey(
    EncounterMethodSummarySchema.annotate({
      description: 'The method by which this encounter happens.',
    }),
  ),
  condition_values: Schema.Array(EncounterConditionValueSummarySchema).annotate({
    description: 'A list of condition values that must be in effect for this encounter to occur.',
    readOnly: true,
  }),
  pokemon_details: Schema.Union([EncounterPokemonDetailSchema, Schema.Null]).annotate({
    description: 'Additional properties of the encountered Pokémon, or null if unspecified.',
    readOnly: true,
  }),
})

export type LocationAreaEncounterDetail = Schema.Schema.Type<
  typeof LocationAreaEncounterDetailSchema
>

export const LocationAreaPokemonEncounterVersionSchema = Schema.Struct({
  version: VersionSummarySchema.annotate({
    description: 'The game version this encounter happens in.',
  }),
  max_chance: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total percentage of all encounter potential.',
  }),
  encounter_details: Schema.Array(LocationAreaEncounterDetailSchema).annotate({
    description: 'A list of encounters and their specifics.',
  }),
})

export type LocationAreaPokemonEncounterVersion = Schema.Schema.Type<
  typeof LocationAreaPokemonEncounterVersionSchema
>

export const LocationAreaPokemonEncounterSchema = Schema.Struct({
  pokemon: PokemonSummarySchema.annotate({ description: 'The Pokémon being encountered.' }),
  version_details: Schema.Array(LocationAreaPokemonEncounterVersionSchema).annotate({
    description:
      'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
  }),
})

export type LocationAreaPokemonEncounter = Schema.Schema.Type<
  typeof LocationAreaPokemonEncounterSchema
>

export const LocationAreaDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The internal id of an API resource within game data.' }),
  encounter_method_rates: Schema.Array(LocationAreaEncounterRateSchema).annotate({
    description:
      'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
    readOnly: true,
  }),
  location: LocationSummarySchema.annotate({
    description: 'The region this location area can be found in.',
  }),
  names: Schema.Array(LocationAreaNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_encounters: Schema.Array(LocationAreaPokemonEncounterSchema).annotate({
    description:
      'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
    readOnly: true,
  }),
})

export type LocationAreaDetail = Schema.Schema.Type<typeof LocationAreaDetailSchema>

export const LocationAreaSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type LocationAreaSummary = Schema.Schema.Type<typeof LocationAreaSummarySchema>

export const LocationNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type LocationName = Schema.Schema.Type<typeof LocationNameSchema>

export const LocationGameIndexSchema = Schema.Struct({
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation relevent to this game index.',
  }),
})

export type LocationGameIndex = Schema.Schema.Type<typeof LocationGameIndexSchema>

export const LocationDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  region: Schema.Union([RegionSummarySchema, Schema.Null]).annotate({
    description: 'The region this location can be found in.',
  }),
  names: Schema.Array(LocationNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  game_indices: Schema.Array(LocationGameIndexSchema).annotate({
    description: 'A list of game indices relevent to this location by generation.',
    readOnly: true,
  }),
  areas: Schema.Array(LocationAreaSummarySchema).annotate({
    description: 'Areas that can be found within this location.',
    readOnly: true,
  }),
})

export type LocationDetail = Schema.Schema.Type<typeof LocationDetailSchema>

export const MachineDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  item: ItemSummarySchema.annotate({
    description: 'The TM or HM item that corresponds to this machine.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group that this machine applies to.',
  }),
  move: MoveSummarySchema.annotate({ description: 'The move that is taught by this machine.' }),
})

export type MachineDetail = Schema.Schema.Type<typeof MachineDetailSchema>

export const MoveBattleStyleNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveBattleStyleName = Schema.Schema.Type<typeof MoveBattleStyleNameSchema>

export const MoveBattleStyleDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(MoveBattleStyleNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type MoveBattleStyleDetail = Schema.Schema.Type<typeof MoveBattleStyleDetailSchema>

export const MoveBattleStyleSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveBattleStyleSummary = Schema.Schema.Type<typeof MoveBattleStyleSummarySchema>

export const MoveEffectEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  short_effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 300, {
      expected: 'a string of at most 300 characters',
    }),
  ).annotate({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type MoveEffectEffectText = Schema.Schema.Type<typeof MoveEffectEffectTextSchema>

export const MoveChangeSchema = Schema.Struct({
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({ description: 'The percent value of how likely this move is to be successful.' }),
  ),
  power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(250),
      ),
    ).annotate({
      description:
        'The base power before the listed version group, or null if power did not change.',
    }),
  ),
  pp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(40),
      ),
    ).annotate({ description: 'Power points. The number of times this move can be used.' }),
  ),
  effect_chance: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The percent value of how likely it is this moves effect will take effect.',
  }),
  effect_entries: Schema.Array(MoveEffectEffectTextSchema).annotate({
    description: 'The effect of this move listed in different languages.',
    readOnly: true,
  }),
  type: Schema.Union([TypeSummarySchema, Schema.Null]).annotate({
    description: 'The elemental type of this move.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which these move stat values were in effect.',
  }),
})

export type MoveChange = Schema.Schema.Type<typeof MoveChangeSchema>

export const MoveComboUsageSchema = Schema.Struct({
  use_before: Schema.NullOr(Schema.Array(MoveSummarySchema)).annotate({
    description: 'A list of moves to use before this move.',
  }),
  use_after: Schema.NullOr(Schema.Array(MoveSummarySchema)).annotate({
    description: 'A list of moves to use after this move.',
  }),
})

export type MoveComboUsage = Schema.Schema.Type<typeof MoveComboUsageSchema>

export const MoveCombosSchema = Schema.Struct({
  normal: MoveComboUsageSchema.annotate({
    description:
      'A detail of moves this move can be used before or after, granting additional appeal points in contests.',
  }),
  super: MoveComboUsageSchema.annotate({
    description:
      'A detail of moves this move can be used before or after, granting additional appeal points in super contests.',
  }),
})

export type MoveCombos = Schema.Schema.Type<typeof MoveCombosSchema>

export const MoveDamageClassDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveDamageClassDescription = Schema.Schema.Type<typeof MoveDamageClassDescriptionSchema>

export const MoveDamageClassNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveDamageClassName = Schema.Schema.Type<typeof MoveDamageClassNameSchema>

export const MoveDamageClassDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  descriptions: Schema.Array(MoveDamageClassDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that fall into this damage class.',
    readOnly: true,
  }),
  names: Schema.Array(MoveDamageClassNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type MoveDamageClassDetail = Schema.Schema.Type<typeof MoveDamageClassDetailSchema>

export const MoveDamageClassSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveDamageClassSummary = Schema.Schema.Type<typeof MoveDamageClassSummarySchema>

export const MoveEffectChangeEffectTextSchema = Schema.Struct({
  effect: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 6000, {
      expected: 'a string of at most 6000 characters',
    }),
  ).annotate({
    description: 'The localized effect text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this effect is in.' }),
})

export type MoveEffectChangeEffectText = Schema.Schema.Type<typeof MoveEffectChangeEffectTextSchema>

export const MoveEffectChangeSchema = Schema.Struct({
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which the previous effect of this ability originated.',
  }),
  effect_entries: Schema.Array(MoveEffectChangeEffectTextSchema).annotate({
    description: 'The previous effect of this ability listed in different languages.',
    readOnly: true,
  }),
})

export type MoveEffectChange = Schema.Schema.Type<typeof MoveEffectChangeSchema>

export const MoveMetaAilmentSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveMetaAilmentSummary = Schema.Schema.Type<typeof MoveMetaAilmentSummarySchema>

export const MoveMetaCategorySummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveMetaCategorySummary = Schema.Schema.Type<typeof MoveMetaCategorySummarySchema>

export const MoveMetaSchema = Schema.Struct({
  ailment: MoveMetaAilmentSummarySchema.annotate({
    description: 'The status ailment this move inflicts on its target.',
  }),
  category: MoveMetaCategorySummarySchema.annotate({
    description: 'The category of move this move falls under, e.g. damage or ailment.',
  }),
  min_hits: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(6),
      ),
    ).annotate({
      description: 'The minimum number of times this move hits. Null if it always only hits once.',
    }),
  ),
  max_hits: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(10),
      ),
    ).annotate({
      description: 'The maximum number of times this move hits. Null if it always only hits once.',
    }),
  ),
  min_turns: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(15),
      ),
    ).annotate({
      description:
        'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
    }),
  ),
  max_turns: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(2),
        Schema.isLessThanOrEqualTo(15),
      ),
    ).annotate({
      description:
        'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
    }),
  ),
  drain: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-100),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
    }),
  ),
  healing: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-100),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
    }),
  ),
  crit_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(8),
      ),
    ).annotate({ description: 'Critical hit rate bonus.' }),
  ),
  ailment_chance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({ description: 'The likelihood this attack will cause an ailment.' }),
  ),
  flinch_chance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description: 'The likelihood this attack will cause the target Pokémon to flinch.',
    }),
  ),
  stat_chance: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description: 'The likelihood this attack will cause a stat change in the target Pokémon.',
    }),
  ),
})

export type MoveMeta = Schema.Schema.Type<typeof MoveMetaSchema>

export const MoveNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveName = Schema.Schema.Type<typeof MoveNameSchema>

export const MoveMetaStatChangeSchema = Schema.Struct({
  change: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-6),
    Schema.isLessThanOrEqualTo(6),
  ).annotate({ description: 'The amount of change.' }),
  stat: StatSummarySchema.annotate({ description: 'The stat being affected.' }),
})

export type MoveMetaStatChange = Schema.Schema.Type<typeof MoveMetaStatChangeSchema>

export const SuperContestEffectSummarySchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type SuperContestEffectSummary = Schema.Schema.Type<typeof SuperContestEffectSummarySchema>

export const MoveTargetSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveTargetSummary = Schema.Schema.Type<typeof MoveTargetSummarySchema>

export const MoveFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.annotate({
    description: 'The localized flavor text for an api resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group that uses this flavor text.',
  }),
})

export type MoveFlavorText = Schema.Schema.Type<typeof MoveFlavorTextSchema>

export const MoveDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  accuracy: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({ description: 'The percent value of how likely this move is to be successful.' }),
  ),
  effect_chance: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'The percent value of how likely it is this moves effect will happen.',
  }),
  pp: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(40),
      ),
    ).annotate({ description: 'Power points. The number of times this move can be used.' }),
  ),
  priority: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-8),
        Schema.isLessThanOrEqualTo(8),
      ),
    ).annotate({
      description:
        'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
    }),
  ),
  power: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description: 'The base power of this move, or null if it has no fixed base power.',
    }),
  ),
  contest_combos: Schema.Union([MoveCombosSchema, Schema.Null]).annotate({
    description: 'A detail of normal and super contest combos that require this move.',
    readOnly: true,
  }),
  contest_type: Schema.Union([ContestTypeSummarySchema, Schema.Null]).annotate({
    description: 'The type of appeal this move gives a Pokémon when used in a contest.',
  }),
  contest_effect: Schema.Union([ContestEffectSummarySchema, Schema.Null]).annotate({
    description: 'The effect the move has when used in a contest.',
  }),
  damage_class: MoveDamageClassSummarySchema.annotate({
    description: 'The type of damage the move inflicts on the target, e.g. physical.',
  }),
  effect_entries: Schema.Array(MoveEffectEffectTextSchema).annotate({
    description: 'The effect of this move listed in different languages.',
    readOnly: true,
  }),
  effect_changes: Schema.Array(MoveEffectChangeSchema).annotate({
    description:
      'The list of previous effects this move has had across version groups of the games.',
    readOnly: true,
  }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation in which this move was introduced.',
  }),
  meta: Schema.Union([MoveMetaSchema, Schema.Null]).annotate({
    description: 'Metadata about this move',
    readOnly: true,
  }),
  names: Schema.Array(MoveNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  past_values: Schema.Array(MoveChangeSchema).annotate({
    description: 'A list of move resource value changes across version groups of the game.',
    readOnly: true,
  }),
  stat_changes: Schema.Array(MoveMetaStatChangeSchema).annotate({
    description: 'A list of stats this moves effects and how much it effects them.',
    readOnly: true,
  }),
  super_contest_effect: Schema.Union([SuperContestEffectSummarySchema, Schema.Null]).annotate({
    description: 'The effect the move has when used in a super contest.',
  }),
  target: MoveTargetSummarySchema.annotate({
    description: 'The type of target that will receive the effects of the attack.',
  }),
  type: TypeSummarySchema.annotate({ description: 'The elemental type of this move.' }),
  machines: Schema.Array(ItemMachineSchema).annotate({
    description: 'A list of the machines that teach this move.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(MoveFlavorTextSchema).annotate({
    description: 'The flavor text of this move listed in different languages.',
    readOnly: true,
  }),
  learned_by_pokemon: Schema.Array(PokemonSummarySchema).annotate({
    description: 'List of Pokemon that can learn the move',
    readOnly: true,
  }),
})

export type MoveDetail = Schema.Schema.Type<typeof MoveDetailSchema>

export const MoveLearnMethodDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveLearnMethodDescription = Schema.Schema.Type<typeof MoveLearnMethodDescriptionSchema>

export const MoveLearnMethodNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveLearnMethodName = Schema.Schema.Type<typeof MoveLearnMethodNameSchema>

export const MoveLearnMethodDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(MoveLearnMethodNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  descriptions: Schema.Array(MoveLearnMethodDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
  version_groups: Schema.Array(VersionGroupSummarySchema).annotate({
    description: 'A list of version groups where moves can be learned through this method.',
    readOnly: true,
  }),
})

export type MoveLearnMethodDetail = Schema.Schema.Type<typeof MoveLearnMethodDetailSchema>

export const MoveLearnMethodSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type MoveLearnMethodSummary = Schema.Schema.Type<typeof MoveLearnMethodSummarySchema>

export const MoveMetaAilmentNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveMetaAilmentName = Schema.Schema.Type<typeof MoveMetaAilmentNameSchema>

export const MoveMetaAilmentDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that cause this ailment.',
    readOnly: true,
  }),
  names: Schema.Array(MoveMetaAilmentNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type MoveMetaAilmentDetail = Schema.Schema.Type<typeof MoveMetaAilmentDetailSchema>

export const MoveMetaCategoryDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveMetaCategoryDescription = Schema.Schema.Type<
  typeof MoveMetaCategoryDescriptionSchema
>

export const MoveMetaCategoryDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  descriptions: Schema.Array(MoveMetaCategoryDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that fall into this category.',
    readOnly: true,
  }),
})

export type MoveMetaCategoryDetail = Schema.Schema.Type<typeof MoveMetaCategoryDetailSchema>

export const MoveStatChangeSchema = Schema.Struct({
  change: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-6),
    Schema.isLessThanOrEqualTo(6),
  ).annotate({ description: 'The maximum amount of change to the referenced stat.' }),
  move: MoveSummarySchema.annotate({ description: 'The move causing the change.' }),
})

export type MoveStatChange = Schema.Schema.Type<typeof MoveStatChangeSchema>

export const MoveTargetDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveTargetDescription = Schema.Schema.Type<typeof MoveTargetDescriptionSchema>

export const MoveTargetNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type MoveTargetName = Schema.Schema.Type<typeof MoveTargetNameSchema>

export const MoveTargetDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  descriptions: Schema.Array(MoveTargetDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that that are directed at this target.',
    readOnly: true,
  }),
  names: Schema.Array(MoveTargetNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type MoveTargetDetail = Schema.Schema.Type<typeof MoveTargetDetailSchema>

export const NatureBattleStylePreferenceSchema = Schema.Struct({
  low_hp_preference: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'Chance of using the move, in percent, if HP is under one half.' }),
  high_hp_preference: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(100),
  ).annotate({ description: 'Chance of using the move, in percent, if HP is over one half.' }),
  move_battle_style: MoveBattleStyleSummarySchema.annotate({
    description: 'The move battle style.',
  }),
})

export type NatureBattleStylePreference = Schema.Schema.Type<
  typeof NatureBattleStylePreferenceSchema
>

export const PokeathlonStatSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokeathlonStatSummary = Schema.Schema.Type<typeof PokeathlonStatSummarySchema>

export const NaturePokeathlonStatSchema = Schema.Struct({
  max_change: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-2),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: 'The amount of change.' }),
  pokeathlon_stat: PokeathlonStatSummarySchema.annotate({
    description: 'The stat being affected.',
  }),
})

export type NaturePokeathlonStat = Schema.Schema.Type<typeof NaturePokeathlonStatSchema>

export const NatureNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type NatureName = Schema.Schema.Type<typeof NatureNameSchema>

export const NatureDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  decreased_stat: Schema.Union([StatSummarySchema, Schema.Null]).annotate({
    description: 'The stat decreased by 10% in Pokémon with this nature.',
  }),
  increased_stat: Schema.Union([StatSummarySchema, Schema.Null]).annotate({
    description: 'The stat increased by 10% in Pokémon with this nature.',
  }),
  likes_flavor: Schema.Union([BerryFlavorSummarySchema, Schema.Null]).annotate({
    description: 'The flavor liked by Pokémon with this nature.',
  }),
  hates_flavor: Schema.Union([BerryFlavorSummarySchema, Schema.Null]).annotate({
    description: 'The flavor hated by Pokémon with this nature.',
  }),
  pokeathlon_stat_changes: Schema.Array(NaturePokeathlonStatSchema).annotate({
    description: 'A list of Pokéathlon stats this nature effects and how much it effects them.',
    readOnly: true,
  }),
  move_battle_style_preferences: Schema.Array(NatureBattleStylePreferenceSchema).annotate({
    description:
      'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
    readOnly: true,
  }),
  names: Schema.Array(NatureNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type NatureDetail = Schema.Schema.Type<typeof NatureDetailSchema>

export const PaginatedAbilitySummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/ability/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/ability/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(AbilitySummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedAbilitySummaryList = Schema.Schema.Type<
  typeof PaginatedAbilitySummaryListSchema
>

export const PaginatedBerryFirmnessSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(BerryFirmnessSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedBerryFirmnessSummaryList = Schema.Schema.Type<
  typeof PaginatedBerryFirmnessSummaryListSchema
>

export const PaginatedBerryFlavorSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(BerryFlavorSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedBerryFlavorSummaryList = Schema.Schema.Type<
  typeof PaginatedBerryFlavorSummaryListSchema
>

export const PaginatedBerrySummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/berry/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(BerrySummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedBerrySummaryList = Schema.Schema.Type<typeof PaginatedBerrySummaryListSchema>

export const PaginatedCharacteristicSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/characteristic/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/characteristic/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(CharacteristicSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedCharacteristicSummaryList = Schema.Schema.Type<
  typeof PaginatedCharacteristicSummaryListSchema
>

export const PaginatedContestEffectSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/contest-effect/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/contest-effect/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ContestEffectSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedContestEffectSummaryList = Schema.Schema.Type<
  typeof PaginatedContestEffectSummaryListSchema
>

export const PaginatedContestTypeSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/contest-type/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/contest-type/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ContestTypeSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedContestTypeSummaryList = Schema.Schema.Type<
  typeof PaginatedContestTypeSummaryListSchema
>

export const PaginatedCurrencySummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/currency/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/currency/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(CurrencySummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedCurrencySummaryList = Schema.Schema.Type<
  typeof PaginatedCurrencySummaryListSchema
>

export const PaginatedEggGroupSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/egg-group/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/egg-group/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EggGroupSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEggGroupSummaryList = Schema.Schema.Type<
  typeof PaginatedEggGroupSummaryListSchema
>

export const PaginatedEncounterConditionSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EncounterConditionSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEncounterConditionSummaryList = Schema.Schema.Type<
  typeof PaginatedEncounterConditionSummaryListSchema
>

export const PaginatedEncounterConditionValueSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: [
        'https://pokeapi.co/api/v2/encounter-condition-value/?offset=40&limit=20',
      ],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: [
        'https://pokeapi.co/api/v2/encounter-condition-value/?offset=0&limit=20',
      ],
    }),
  ),
  results: Schema.Array(EncounterConditionValueSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEncounterConditionValueSummaryList = Schema.Schema.Type<
  typeof PaginatedEncounterConditionValueSummaryListSchema
>

export const PaginatedEncounterMethodSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/encounter-method/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/encounter-method/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EncounterMethodSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEncounterMethodSummaryList = Schema.Schema.Type<
  typeof PaginatedEncounterMethodSummaryListSchema
>

export const PaginatedEvolutionChainSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EvolutionChainSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEvolutionChainSummaryList = Schema.Schema.Type<
  typeof PaginatedEvolutionChainSummaryListSchema
>

export const PaginatedEvolutionTriggerSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EvolutionTriggerSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEvolutionTriggerSummaryList = Schema.Schema.Type<
  typeof PaginatedEvolutionTriggerSummaryListSchema
>

export const PaginatedEvolutionVariableSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(EvolutionVariableSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedEvolutionVariableSummaryList = Schema.Schema.Type<
  typeof PaginatedEvolutionVariableSummaryListSchema
>

export const PaginatedGenderSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/gender/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/gender/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(GenderSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedGenderSummaryList = Schema.Schema.Type<typeof PaginatedGenderSummaryListSchema>

export const PaginatedGenerationSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/generation/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/generation/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(GenerationSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedGenerationSummaryList = Schema.Schema.Type<
  typeof PaginatedGenerationSummaryListSchema
>

export const PaginatedGrowthRateSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/growth-rate/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/growth-rate/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(GrowthRateSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedGrowthRateSummaryList = Schema.Schema.Type<
  typeof PaginatedGrowthRateSummaryListSchema
>

export const PaginatedItemAttributeSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-attribute/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-attribute/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ItemAttributeSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedItemAttributeSummaryList = Schema.Schema.Type<
  typeof PaginatedItemAttributeSummaryListSchema
>

export const PaginatedItemCategorySummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-category/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-category/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ItemCategorySummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedItemCategorySummaryList = Schema.Schema.Type<
  typeof PaginatedItemCategorySummaryListSchema
>

export const PaginatedItemFlingEffectSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ItemFlingEffectSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedItemFlingEffectSummaryList = Schema.Schema.Type<
  typeof PaginatedItemFlingEffectSummaryListSchema
>

export const PaginatedItemPocketSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-pocket/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item-pocket/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ItemPocketSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedItemPocketSummaryList = Schema.Schema.Type<
  typeof PaginatedItemPocketSummaryListSchema
>

export const PaginatedItemSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/item/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(ItemSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedItemSummaryList = Schema.Schema.Type<typeof PaginatedItemSummaryListSchema>

export const PaginatedLanguageSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/language/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/language/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(LanguageSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedLanguageSummaryList = Schema.Schema.Type<
  typeof PaginatedLanguageSummaryListSchema
>

export const PaginatedLocationAreaSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/location-area/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/location-area/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(LocationAreaSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedLocationAreaSummaryList = Schema.Schema.Type<
  typeof PaginatedLocationAreaSummaryListSchema
>

export const PaginatedLocationSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/location/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/location/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(LocationSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedLocationSummaryList = Schema.Schema.Type<
  typeof PaginatedLocationSummaryListSchema
>

export const PaginatedMachineSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/machine/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/machine/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MachineSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMachineSummaryList = Schema.Schema.Type<
  typeof PaginatedMachineSummaryListSchema
>

export const PaginatedMoveBattleStyleSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveBattleStyleSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveBattleStyleSummaryList = Schema.Schema.Type<
  typeof PaginatedMoveBattleStyleSummaryListSchema
>

export const PaginatedMoveDamageClassSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveDamageClassSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveDamageClassSummaryList = Schema.Schema.Type<
  typeof PaginatedMoveDamageClassSummaryListSchema
>

export const PaginatedMoveLearnMethodSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveLearnMethodSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveLearnMethodSummaryList = Schema.Schema.Type<
  typeof PaginatedMoveLearnMethodSummaryListSchema
>

export const PaginatedMoveMetaAilmentSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-ailment/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-ailment/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveMetaAilmentSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveMetaAilmentSummaryList = Schema.Schema.Type<
  typeof PaginatedMoveMetaAilmentSummaryListSchema
>

export const PaginatedMoveMetaCategorySummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-category/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-category/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveMetaCategorySummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveMetaCategorySummaryList = Schema.Schema.Type<
  typeof PaginatedMoveMetaCategorySummaryListSchema
>

export const PaginatedMoveSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveSummaryList = Schema.Schema.Type<typeof PaginatedMoveSummaryListSchema>

export const PaginatedMoveTargetSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-target/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/move-target/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(MoveTargetSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedMoveTargetSummaryList = Schema.Schema.Type<
  typeof PaginatedMoveTargetSummaryListSchema
>

export const PaginatedNatureSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/nature/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/nature/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(NatureSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedNatureSummaryList = Schema.Schema.Type<typeof PaginatedNatureSummaryListSchema>

export const PalParkAreaSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PalParkAreaSummary = Schema.Schema.Type<typeof PalParkAreaSummarySchema>

export const PaginatedPalParkAreaSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PalParkAreaSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPalParkAreaSummaryList = Schema.Schema.Type<
  typeof PaginatedPalParkAreaSummaryListSchema
>

export const PaginatedPokeathlonStatSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokeathlonStatSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokeathlonStatSummaryList = Schema.Schema.Type<
  typeof PaginatedPokeathlonStatSummaryListSchema
>

export const PokedexSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokedexSummary = Schema.Schema.Type<typeof PokedexSummarySchema>

export const PaginatedPokedexSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokedex/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokedex/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokedexSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokedexSummaryList = Schema.Schema.Type<
  typeof PaginatedPokedexSummaryListSchema
>

export const PokemonColorSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonColorSummary = Schema.Schema.Type<typeof PokemonColorSummarySchema>

export const PaginatedPokemonColorSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonColorSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonColorSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonColorSummaryListSchema
>

export const PaginatedPokemonFormSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonFormSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonFormSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonFormSummaryListSchema
>

export const PokemonHabitatSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonHabitatSummary = Schema.Schema.Type<typeof PokemonHabitatSummarySchema>

export const PaginatedPokemonHabitatSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonHabitatSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonHabitatSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonHabitatSummaryListSchema
>

export const PokemonShapeSummarySchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name of the referenced resource.' }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL of the referenced resource.',
    readOnly: true,
  }),
})

export type PokemonShapeSummary = Schema.Schema.Type<typeof PokemonShapeSummarySchema>

export const PaginatedPokemonShapeSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonShapeSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonShapeSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonShapeSummaryListSchema
>

export const PaginatedPokemonSpeciesSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonSpeciesSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonSpeciesSummaryListSchema
>

export const PaginatedPokemonSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/pokemon/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(PokemonSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedPokemonSummaryList = Schema.Schema.Type<
  typeof PaginatedPokemonSummaryListSchema
>

export const PaginatedRegionSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/region/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/region/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(RegionSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedRegionSummaryList = Schema.Schema.Type<typeof PaginatedRegionSummaryListSchema>

export const PaginatedStatSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/stat/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/stat/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(StatSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedStatSummaryList = Schema.Schema.Type<typeof PaginatedStatSummaryListSchema>

export const PaginatedSuperContestEffectSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(SuperContestEffectSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedSuperContestEffectSummaryList = Schema.Schema.Type<
  typeof PaginatedSuperContestEffectSummaryListSchema
>

export const PaginatedTypeSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/type/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/type/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedTypeSummaryList = Schema.Schema.Type<typeof PaginatedTypeSummaryListSchema>

export const PaginatedVersionGroupSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/version-group/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/version-group/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(VersionGroupSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedVersionGroupSummaryList = Schema.Schema.Type<
  typeof PaginatedVersionGroupSummaryListSchema
>

export const PaginatedVersionSummaryListSchema = Schema.Struct({
  count: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total number of resources available from this API.',
    jsonSchemaExamples: [100],
  }),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/version/?offset=40&limit=20'],
    }),
  ),
  previous: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      jsonSchemaExamples: ['https://pokeapi.co/api/v2/version/?offset=0&limit=20'],
    }),
  ),
  results: Schema.Array(VersionSummarySchema).annotate({
    description: 'A list of API resources on this page.',
  }),
})

export type PaginatedVersionSummaryList = Schema.Schema.Type<
  typeof PaginatedVersionSummaryListSchema
>

export const PalParkAreaNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PalParkAreaName = Schema.Schema.Type<typeof PalParkAreaNameSchema>

export const PalParkEncounterSchema = Schema.Struct({
  base_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The base score given to the player when this Pokémon is caught during a pal park run.',
    }),
  ),
  rate: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'The base rate for encountering this Pokémon in this pal park area.' }),
  pokemon_species: PokemonSpeciesSummarySchema.annotate({
    description: 'The Pokémon species being encountered.',
  }),
})

export type PalParkEncounter = Schema.Schema.Type<typeof PalParkEncounterSchema>

export const PalParkAreaDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(PalParkAreaNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_encounters: Schema.Array(PalParkEncounterSchema).annotate({
    description: 'A list of Pokémon encountered in thi pal park area along with details.',
    readOnly: true,
  }),
})

export type PalParkAreaDetail = Schema.Schema.Type<typeof PalParkAreaDetailSchema>

export const PokeapiMetaResponseSchema = Schema.Struct({
  deploy_date: Schema.NullOr(Schema.String).annotate({
    description: 'The deployment time as a Unix timestamp string.',
  }),
  hash: Schema.NullOr(Schema.String).annotate({
    description: 'The source commit hash used for this deployment.',
  }),
  tag: Schema.NullOr(Schema.String).annotate({
    description: 'The deployment tag, or null if the deployment has no tag.',
  }),
})

export type PokeapiMetaResponse = Schema.Schema.Type<typeof PokeapiMetaResponseSchema>

export const PokeathlonStatAffectingNatureSchema = Schema.Struct({
  max_change: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(-2),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: 'The maximum amount of change to the referenced Pokéathlon stat.' }),
  nature: NatureSummarySchema.annotate({ description: 'The nature causing the change.' }),
})

export type PokeathlonStatAffectingNature = Schema.Schema.Type<
  typeof PokeathlonStatAffectingNatureSchema
>

export const PokeathlonStatAffectingNaturesSchema = Schema.Struct({
  increase: Schema.Array(PokeathlonStatAffectingNatureSchema).annotate({
    description: 'A list of natures and how they change the referenced Pokéathlon stat.',
  }),
  decrease: Schema.Array(PokeathlonStatAffectingNatureSchema).annotate({
    description: 'A list of natures and how they change the referenced Pokéathlon stat.',
  }),
})

export type PokeathlonStatAffectingNatures = Schema.Schema.Type<
  typeof PokeathlonStatAffectingNaturesSchema
>

export const PokeathlonStatNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokeathlonStatName = Schema.Schema.Type<typeof PokeathlonStatNameSchema>

export const PokeathlonStatDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  affecting_natures: PokeathlonStatAffectingNaturesSchema.annotate({
    description: 'A detail of natures which affect this Pokéathlon stat positively or negatively.',
    readOnly: true,
  }),
  names: Schema.Array(PokeathlonStatNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type PokeathlonStatDetail = Schema.Schema.Type<typeof PokeathlonStatDetailSchema>

export const PokedexDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokedexDescription = Schema.Schema.Type<typeof PokedexDescriptionSchema>

export const PokedexNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokedexName = Schema.Schema.Type<typeof PokedexNameSchema>

export const PokemonDexNumberSchema = Schema.Struct({
  entry_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The index of this Pokémon species entry within the Pokédex.',
  }),
  pokemon_species: PokemonSpeciesSummarySchema.annotate({
    description: 'The Pokémon species being encountered.',
  }),
})

export type PokemonDexNumber = Schema.Schema.Type<typeof PokemonDexNumberSchema>

export const PokedexDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  is_main_series: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this Pokédex originated in the main series of the video games.',
    }),
  ),
  descriptions: Schema.Array(PokedexDescriptionSchema).annotate({
    description: 'The description of this resource listed in different languages.',
    readOnly: true,
  }),
  names: Schema.Array(PokedexNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_entries: Schema.Array(PokemonDexNumberSchema).annotate({
    description: 'A list of Pokémon catalogued in this Pokédex and their indexes.',
    readOnly: true,
  }),
  region: Schema.Union([RegionSummarySchema, Schema.Null]).annotate({
    description: 'The region this Pokédex catalogues Pokémon for.',
  }),
  version_groups: Schema.Array(VersionGroupSummarySchema).annotate({
    description: 'A list of version groups this Pokédex is relevant to.',
    readOnly: true,
  }),
})

export type PokedexDetail = Schema.Schema.Type<typeof PokedexDetailSchema>

export const PokemonAbilitySchema = Schema.Struct({
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is a hidden ability.' }),
  ),
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  ).annotate({ description: 'The slot this ability occupies in this Pokémon species.' }),
  ability: AbilitySummarySchema.annotate({ description: 'The ability the Pokémon may have.' }),
})

export type PokemonAbility = Schema.Schema.Type<typeof PokemonAbilitySchema>

export const PokemonAbilityPastSchema = Schema.Struct({
  is_hidden: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is a hidden ability.' }),
  ),
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(3),
  ).annotate({ description: 'The slot this ability occupies in this Pokémon species.' }),
  ability: Schema.Union([AbilitySummarySchema, Schema.Null]).annotate({
    description: 'The ability the Pokémon may have.',
  }),
})

export type PokemonAbilityPast = Schema.Schema.Type<typeof PokemonAbilityPastSchema>

export const PokemonColorNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonColorName = Schema.Schema.Type<typeof PokemonColorNameSchema>

export const PokemonColorDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(PokemonColorNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of the Pokémon species that have this color.',
    readOnly: true,
  }),
})

export type PokemonColorDetail = Schema.Schema.Type<typeof PokemonColorDetailSchema>

export const PokemonCriesSchema = Schema.Struct({
  latest: Schema.NullOr(Schema.String).annotate({
    description: "The latest depiction of this Pokémon's cry.",
  }),
  legacy: Schema.NullOr(Schema.String).annotate({
    description: "The legacy depiction of this Pokémon's cry.",
  }),
})

export type PokemonCries = Schema.Schema.Type<typeof PokemonCriesSchema>

export const PokemonPastAbilitySchema = Schema.Struct({
  abilities: Schema.Array(PokemonAbilityPastSchema).annotate({
    description:
      'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
  }),
  generation: GenerationSummarySchema.annotate({
    description: 'The last generation in which the referenced pokémon had the listed abilities.',
  }),
})

export type PokemonPastAbility = Schema.Schema.Type<typeof PokemonPastAbilitySchema>

export const PokemonGameIndexSchema = Schema.Struct({
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The internal id of an API resource within game data.' }),
  version: VersionSummarySchema.annotate({
    description: 'The version relevent to this game index.',
  }),
})

export type PokemonGameIndex = Schema.Schema.Type<typeof PokemonGameIndexSchema>

export const PokemonHeldItemSummarySchema = Schema.Struct({
  item: ItemSummarySchema.annotate({ description: 'The item the referenced Pokémon holds.' }),
  version_details: Schema.Array(PokemonHeldItemVersionSchema).annotate({
    description: 'The details of the different versions in which the item is held.',
  }),
})

export type PokemonHeldItemSummary = Schema.Schema.Type<typeof PokemonHeldItemSummarySchema>

export const PokemonMoveVersionGroupSchema = Schema.Struct({
  level_learned_at: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The minimum level to learn the move.',
  }),
  move_learn_method: MoveLearnMethodSummarySchema.annotate({
    description: 'The method by which the move is learned.',
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group in which the move is learned.',
  }),
  order: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
    }),
  ),
  enhancement_level: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
    }),
  ),
})

export type PokemonMoveVersionGroup = Schema.Schema.Type<typeof PokemonMoveVersionGroupSchema>

export const PokemonMoveSchema = Schema.Struct({
  move: MoveSummarySchema.annotate({ description: 'The move the Pokémon can learn.' }),
  version_group_details: Schema.Array(PokemonMoveVersionGroupSchema).annotate({
    description: 'The details of the version in which the Pokémon can learn the move.',
  }),
})

export type PokemonMove = Schema.Schema.Type<typeof PokemonMoveSchema>

export const PokemonSpritesOtherDreamWorldSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the default Pokémon Dream World front image, or null if unavailable.',
  }),
  front_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the female Pokémon Dream World front image, or null if unavailable.',
  }),
})

export type PokemonSpritesOtherDreamWorld = Schema.Schema.Type<
  typeof PokemonSpritesOtherDreamWorldSchema
>

export const PokemonSpritesOtherHomeSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the default Pokémon HOME front image, or null if unavailable.',
  }),
  front_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the female Pokémon HOME front image, or null if unavailable.',
  }),
  front_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny Pokémon HOME front image, or null if unavailable.',
  }),
  front_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny female Pokémon HOME front image, or null if unavailable.',
  }),
})

export type PokemonSpritesOtherHome = Schema.Schema.Type<typeof PokemonSpritesOtherHomeSchema>

export const PokemonSpritesOtherShowdownSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the default Pokémon Showdown front image, or null if unavailable.',
  }),
  front_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the female Pokémon Showdown front image, or null if unavailable.',
  }),
  front_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny Pokémon Showdown front image, or null if unavailable.',
  }),
  front_shiny_female: Schema.NullOr(Schema.String).annotate({
    description:
      'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
  }),
  back_default: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the default Pokémon Showdown back image, or null if unavailable.',
  }),
  back_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the female Pokémon Showdown back image, or null if unavailable.',
  }),
  back_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny Pokémon Showdown back image, or null if unavailable.',
  }),
  back_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
  }),
})

export type PokemonSpritesOtherShowdown = Schema.Schema.Type<
  typeof PokemonSpritesOtherShowdownSchema
>

export const PokemonSpritesOtherOfficialArtworkSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the default front official artwork, or null if unavailable.',
  }),
  front_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The URL of the shiny front official artwork, or null if unavailable.',
  }),
  versions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description:
        'Additional official artwork grouped by version. Available keys vary by resource.',
    }),
  ),
})

export type PokemonSpritesOtherOfficialArtwork = Schema.Schema.Type<
  typeof PokemonSpritesOtherOfficialArtworkSchema
>

export const PokemonSpritesOtherSchema = Schema.Struct({
  dream_world: Schema.optionalKey(
    PokemonSpritesOtherDreamWorldSchema.annotate({
      description: 'Pokémon Dream World artwork URLs.',
    }),
  ),
  home: Schema.optionalKey(
    PokemonSpritesOtherHomeSchema.annotate({ description: 'Pokémon HOME sprite URLs.' }),
  ),
  showdown: Schema.optionalKey(
    PokemonSpritesOtherShowdownSchema.annotate({ description: 'Pokémon Showdown sprite URLs.' }),
  ),
  'official-artwork': Schema.optionalKey(
    PokemonSpritesOtherOfficialArtworkSchema.annotate({
      description:
        'Official Pokémon artwork URLs, including shiny artwork and version-specific variants.',
    }),
  ),
})

export type PokemonSpritesOther = Schema.Schema.Type<typeof PokemonSpritesOtherSchema>

export const PokemonSpritesSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The default depiction of this Pokémon from the front in battle.',
  }),
  front_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny depiction of this Pokémon from the front in battle.',
  }),
  front_female: Schema.NullOr(Schema.String).annotate({
    description: 'The female depiction of this Pokémon from the front in battle.',
  }),
  front_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny female depiction of this Pokémon from the front in battle.',
  }),
  back_default: Schema.NullOr(Schema.String).annotate({
    description: 'The default depiction of this Pokémon from the back in battle.',
  }),
  back_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny depiction of this Pokémon from the back in battle.',
  }),
  back_female: Schema.NullOr(Schema.String).annotate({
    description: 'The female depiction of this Pokémon from the back in battle.',
  }),
  back_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny female depiction of this Pokémon from the back in battle.',
  }),
  other: Schema.optionalKey(
    PokemonSpritesOtherSchema.annotate({
      description:
        'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    }),
  ),
})

export type PokemonSprites = Schema.Schema.Type<typeof PokemonSpritesSchema>

export const PokemonStatSchema = Schema.Struct({
  base_stat: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({ description: 'The base value of the stat.' }),
  effort: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(255),
  ).annotate({ description: 'The effort points (EV) the Pokémon has in the stat.' }),
  stat: StatSummarySchema.annotate({ description: 'The stat the Pokémon has.' }),
})

export type PokemonStat = Schema.Schema.Type<typeof PokemonStatSchema>

export const PokemonPastStatSchema = Schema.Struct({
  generation: GenerationSummarySchema.annotate({
    description: 'The last generation in which the referenced pokémon had the listed stats.',
  }),
  stats: Schema.Array(PokemonStatSchema).annotate({
    description: 'The stat the Pokémon had up to and including the listed generation.',
  }),
})

export type PokemonPastStat = Schema.Schema.Type<typeof PokemonPastStatSchema>

export const PokemonTypeSchema = Schema.Struct({
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: "The order the Pokémon's types are listed in." }),
  type: TypeSummarySchema.annotate({ description: 'The type the referenced Pokémon has.' }),
})

export type PokemonType = Schema.Schema.Type<typeof PokemonTypeSchema>

export const PokemonPastTypeSchema = Schema.Struct({
  generation: GenerationSummarySchema.annotate({
    description: 'The last generation in which the referenced pokémon had the listed types.',
  }),
  types: Schema.Array(PokemonTypeSchema).annotate({
    description: 'The types the referenced pokémon had up to and including the listed generation.',
  }),
})

export type PokemonPastType = Schema.Schema.Type<typeof PokemonPastTypeSchema>

export const PokemonDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  base_experience: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The base experience gained for defeating this Pokémon.' }),
  ),
  height: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The height of this Pokémon in decimetres.' }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Set for exactly one Pokémon used as the default for each species.',
    }),
  ),
  order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'Order for sorting. Almost national order, except families are grouped together.',
    }),
  ),
  weight: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({ description: 'The weight of this Pokémon in hectograms.' }),
  ),
  abilities: Schema.Array(PokemonAbilitySchema).annotate({
    description: 'A list of abilities this Pokémon could potentially have.',
    readOnly: true,
  }),
  past_abilities: Schema.Array(PokemonPastAbilitySchema).annotate({
    description: 'A list of details showing abilities this pokémon had in previous generations',
    readOnly: true,
  }),
  forms: Schema.Array(PokemonFormSummarySchema).annotate({
    description: 'A list of forms this Pokémon can take on.',
    readOnly: true,
  }),
  game_indices: Schema.Array(PokemonGameIndexSchema).annotate({
    description: 'A list of game indices relevent to Pokémon item by generation.',
    readOnly: true,
  }),
  held_items: Schema.Array(PokemonHeldItemSummarySchema).annotate({
    description: 'A list of items this Pokémon may be holding when encountered.',
    readOnly: true,
  }),
  location_area_encounters: Schema.String.annotate({
    description:
      'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
    readOnly: true,
  }),
  moves: Schema.Array(PokemonMoveSchema).annotate({
    description:
      'A list of moves along with learn methods and level details pertaining to specific version groups.',
    readOnly: true,
  }),
  species: PokemonSpeciesSummarySchema.annotate({
    description: 'The species this Pokémon belongs to.',
  }),
  sprites: PokemonSpritesSchema.annotate({
    description:
      "A set of sprites used to depict this Pokémon in the game. A visual representation of the various sprites can be found at <a href='https://github.com/PokeAPI/sprites#sprites'>PokeAPI/sprites</a>",
    readOnly: true,
  }),
  cries: PokemonCriesSchema.annotate({
    description:
      "A set of cries used to depict this Pokémon in the game. A visual representation of the various cries can be found at <a href='https://github.com/PokeAPI/cries#cries'>PokeAPI/cries</a>",
    readOnly: true,
  }),
  stats: Schema.Array(PokemonStatSchema).annotate({
    description: 'A list of base stat values for this Pokémon.',
    readOnly: true,
  }),
  past_stats: Schema.Array(PokemonPastStatSchema).annotate({
    description: 'A list of details showing stats this pokémon had in previous generations',
    readOnly: true,
  }),
  types: Schema.Array(PokemonTypeSchema).annotate({
    description: 'A list of details showing types this Pokémon has.',
    readOnly: true,
  }),
  past_types: Schema.Array(PokemonPastTypeSchema).annotate({
    description: 'A list of details showing types this pokémon had in previous generations',
    readOnly: true,
  }),
})

export type PokemonDetail = Schema.Schema.Type<typeof PokemonDetailSchema>

export const PokemonDexEntrySchema = Schema.Struct({
  entry_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The index number within the Pokédex.',
  }),
  pokedex: PokedexSummarySchema.annotate({
    description: 'The Pokédex the referenced Pokémon species can be found in.',
  }),
})

export type PokemonDexEntry = Schema.Schema.Type<typeof PokemonDexEntrySchema>

export const PokemonEncounterDetailResponseSchema = Schema.Struct({
  chance: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Percent chance that this encounter will occur.',
  }),
  condition_values: Schema.Array(EncounterConditionValueSummarySchema).annotate({
    description: 'A list of condition values that must be in effect for this encounter to occur.',
  }),
  max_level: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The highest level the Pokémon could be encountered at.',
  }),
  method: EncounterMethodSummarySchema.annotate({
    description: 'The method by which this encounter happens.',
  }),
  min_level: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The lowest level the Pokémon could be encountered at.',
  }),
})

export type PokemonEncounterDetailResponse = Schema.Schema.Type<
  typeof PokemonEncounterDetailResponseSchema
>

export const PokemonEncounterVersionDetailResponseSchema = Schema.Struct({
  version: VersionSummarySchema.annotate({
    description: 'The game version this encounter happens in.',
  }),
  max_chance: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The total percentage of all encounter potential.',
  }),
  encounter_details: Schema.Array(PokemonEncounterDetailResponseSchema).annotate({
    description: 'A list of encounters and their specifics.',
  }),
})

export type PokemonEncounterVersionDetailResponse = Schema.Schema.Type<
  typeof PokemonEncounterVersionDetailResponseSchema
>

export const PokemonEncounterResponseSchema = Schema.Struct({
  location_area: LocationAreaSummarySchema.annotate({
    description: 'The location area the referenced Pokémon can be encountered in.',
  }),
  version_details: Schema.Array(PokemonEncounterVersionDetailResponseSchema).annotate({
    description: 'A list of versions and encounters with the referenced Pokémon that might happen.',
  }),
})

export type PokemonEncounterResponse = Schema.Schema.Type<typeof PokemonEncounterResponseSchema>

export const PokemonFormSpritesSchema = Schema.Struct({
  front_default: Schema.NullOr(Schema.String).annotate({
    description: 'The default depiction of this Pokémon from the front in battle.',
  }),
  front_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny depiction of this Pokémon from the front in battle.',
  }),
  front_female: Schema.NullOr(Schema.String).annotate({
    description: 'The female depiction of this Pokémon from the front in battle.',
  }),
  front_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny female depiction of this Pokémon from the front in battle.',
  }),
  back_default: Schema.NullOr(Schema.String).annotate({
    description: 'The default depiction of this Pokémon from the back in battle.',
  }),
  back_shiny: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny depiction of this Pokémon from the back in battle.',
  }),
  back_female: Schema.NullOr(Schema.String).annotate({
    description: 'The female depiction of this Pokémon from the back in battle.',
  }),
  back_shiny_female: Schema.NullOr(Schema.String).annotate({
    description: 'The shiny female depiction of this Pokémon from the back in battle.',
  }),
  other: Schema.optionalKey(
    PokemonSpritesOtherSchema.annotate({
      description:
        'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
    }),
  ),
  versions: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Record(Schema.String, Schema.Unknown)).annotate({
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    }),
  ),
})

export type PokemonFormSprites = Schema.Schema.Type<typeof PokemonFormSpritesSchema>

export const PokemonFormNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonFormName = Schema.Schema.Type<typeof PokemonFormNameSchema>

export const PokemonFormTypeSchema = Schema.Struct({
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: "The order the Pokémon's types are listed in." }),
  type: TypeSummarySchema.annotate({ description: 'The type the referenced Form has.' }),
})

export type PokemonFormType = Schema.Schema.Type<typeof PokemonFormTypeSchema>

export const PokemonFormTriggerConditionSchema = Schema.Struct({
  trigger: Schema.String.annotate({ description: 'The trigger for this form change.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The name of the required item, ability, or move. Only present for a resource-based trigger.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description:
        'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
    }),
  ),
  base_form: Schema.optionalKey(
    PokemonFormSummarySchema.annotate({
      description: 'The required base form. Only present when the trigger specifies one.',
    }),
  ),
})

export type PokemonFormTriggerCondition = Schema.Schema.Type<
  typeof PokemonFormTriggerConditionSchema
>

export const PokemonFormFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.annotate({
    description:
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
  version: VersionSummarySchema.annotate({
    description: 'The game version this flavor text is extracted from.',
  }),
})

export type PokemonFormFlavorText = Schema.Schema.Type<typeof PokemonFormFlavorTextSchema>

export const PokemonFormDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
    }),
  ),
  form_order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description: "The order in which forms should be sorted within a species' forms.",
    }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True for exactly one form used as the default for each Pokémon.',
    }),
  ),
  is_battle_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this form can only happen during battle.',
    }),
  ),
  is_mega: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this form requires mega evolution.' }),
  ),
  form_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'The name of this form.' }),
  pokemon: PokemonSummarySchema.annotate({
    description: 'The Pokémon that can take on this form.',
  }),
  sprites: PokemonFormSpritesSchema.annotate({
    description: 'A set of sprites used to depict this Pokémon form in the game.',
    readOnly: true,
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group this Pokémon form was introduced in.',
  }),
  form_names: Schema.Array(PokemonFormNameSchema).annotate({
    description:
      'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
    readOnly: true,
  }),
  names: Schema.Array(PokemonFormNameSchema).annotate({
    description:
      'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
    readOnly: true,
  }),
  types: Schema.Array(PokemonFormTypeSchema).annotate({
    description: 'A list of details showing types this Pokémon form has.',
    readOnly: true,
  }),
  trigger_conditions: Schema.Array(PokemonFormTriggerConditionSchema).annotate({
    description:
      'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(PokemonFormFlavorTextSchema).annotate({
    description: 'The flavor text of this form listed in different languages and versions.',
    readOnly: true,
  }),
})

export type PokemonFormDetail = Schema.Schema.Type<typeof PokemonFormDetailSchema>

export const PokemonHabitatNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonHabitatName = Schema.Schema.Type<typeof PokemonHabitatNameSchema>

export const PokemonHabitatDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(PokemonHabitatNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of the Pokémon species that can be found in this habitat.',
    readOnly: true,
  }),
})

export type PokemonHabitatDetail = Schema.Schema.Type<typeof PokemonHabitatDetailSchema>

export const PokemonShapeAwesomeNameSchema = Schema.Struct({
  awesome_name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({
    description: 'The localized "scientific" name for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({
    description: 'The language this "scientific" name is in.',
  }),
})

export type PokemonShapeAwesomeName = Schema.Schema.Type<typeof PokemonShapeAwesomeNameSchema>

export const PokemonShapeNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonShapeName = Schema.Schema.Type<typeof PokemonShapeNameSchema>

export const PokemonShapeDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  awesome_names: Schema.Array(PokemonShapeAwesomeNameSchema).annotate({
    description: 'The "scientific" name of this Pokémon shape listed in different languages.',
    readOnly: true,
  }),
  names: Schema.Array(PokemonShapeNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon_species: Schema.Array(PokemonSpeciesSummarySchema).annotate({
    description: 'A list of the Pokémon species that have this shape.',
    readOnly: true,
  }),
})

export type PokemonShapeDetail = Schema.Schema.Type<typeof PokemonShapeDetailSchema>

export const PokemonSpeciesDescriptionSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ).annotate({
      description: 'The localized description for an API resource in a specific language.',
    }),
  ),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonSpeciesDescription = Schema.Schema.Type<typeof PokemonSpeciesDescriptionSchema>

export const PokemonSpeciesNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type PokemonSpeciesName = Schema.Schema.Type<typeof PokemonSpeciesNameSchema>

export const PokemonSpeciesPalParkEncounterSchema = Schema.Struct({
  base_score: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
    }),
  ),
  rate: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({
    description: 'The base rate for encountering the referenced Pokémon in this pal park area.',
  }),
  area: PalParkAreaSummarySchema.annotate({
    description: 'The pal park area where this encounter happens.',
  }),
})

export type PokemonSpeciesPalParkEncounter = Schema.Schema.Type<
  typeof PokemonSpeciesPalParkEncounterSchema
>

export const PokemonSpeciesFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.annotate({
    description:
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
  version: VersionSummarySchema.annotate({
    description: 'The game version this flavor text is extracted from.',
  }),
})

export type PokemonSpeciesFlavorText = Schema.Schema.Type<typeof PokemonSpeciesFlavorTextSchema>

export const PokemonSpeciesGenusSchema = Schema.Struct({
  genus: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ).annotate({ description: 'The localized genus for the referenced Pokémon species' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this genus is in.' }),
})

export type PokemonSpeciesGenus = Schema.Schema.Type<typeof PokemonSpeciesGenusSchema>

export const PokemonSpeciesVarietySchema = Schema.Struct({
  is_default: Schema.Boolean.annotate({
    description: 'Whether this variety is the default variety.',
  }),
  pokemon: PokemonSummarySchema.annotate({ description: 'The Pokémon variety.' }),
})

export type PokemonSpeciesVariety = Schema.Schema.Type<typeof PokemonSpeciesVarietySchema>

export const PokemonSpeciesDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
    }),
  ),
  gender_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(8),
      ),
    ).annotate({
      description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
    }),
  ),
  capture_rate: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description: 'The base capture rate; up to 255. The higher the number, the easier the catch.',
    }),
  ),
  base_happiness: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description:
        'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
    }),
  ),
  is_baby: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is a baby Pokémon.' }),
  ),
  is_legendary: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is a legendary Pokémon.' }),
  ),
  is_mythical: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether or not this is a mythical Pokémon.' }),
  ),
  hatch_counter: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(255),
      ),
    ).annotate({
      description:
        "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
    }),
  ),
  has_gender_differences: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this Pokémon has visual gender differences.',
    }),
  ),
  forms_switchable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not this Pokémon has multiple forms and can switch between them.',
    }),
  ),
  growth_rate: GrowthRateSummarySchema.annotate({
    description: 'The rate at which this Pokémon species gains levels.',
  }),
  pokedex_numbers: Schema.Array(PokemonDexEntrySchema).annotate({
    description:
      'A list of Pokedexes and the indexes reserved within them for this Pokémon species.',
    readOnly: true,
  }),
  egg_groups: Schema.Array(EggGroupSummarySchema).annotate({
    description: 'A list of egg groups this Pokémon species is a member of.',
    readOnly: true,
  }),
  color: PokemonColorSummarySchema.annotate({
    description: 'The color of this Pokémon for Pokédex search.',
  }),
  shape: PokemonShapeSummarySchema.annotate({
    description: 'The shape of this Pokémon for Pokédex search.',
  }),
  evolves_from_species: Schema.Union([PokemonSpeciesSummarySchema, Schema.Null]).annotate({
    description: 'The Pokémon species that evolves into this Pokemon_species.',
  }),
  evolution_chain: EvolutionChainSummarySchema.annotate({
    description: 'The evolution chain this Pokémon species is a member of.',
  }),
  habitat: Schema.Union([PokemonHabitatSummarySchema, Schema.Null]).annotate({
    description: 'The habitat this Pokémon species can be encountered in.',
  }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation this Pokémon species was introduced in.',
  }),
  names: Schema.Array(PokemonSpeciesNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pal_park_encounters: Schema.Array(PokemonSpeciesPalParkEncounterSchema).annotate({
    description: 'A list of encounters that can be had with this Pokémon species in pal park.',
    readOnly: true,
  }),
  form_descriptions: Schema.Array(PokemonSpeciesDescriptionSchema).annotate({
    description: 'Descriptions of different forms Pokémon take on within the Pokémon species.',
    readOnly: true,
  }),
  flavor_text_entries: Schema.Array(PokemonSpeciesFlavorTextSchema).annotate({
    description: 'A list of flavor text entries for this Pokémon species.',
    readOnly: true,
  }),
  genera: Schema.Array(PokemonSpeciesGenusSchema).annotate({
    description: 'The genus of this Pokémon species listed in multiple languages.',
    readOnly: true,
  }),
  varieties: Schema.Array(PokemonSpeciesVarietySchema).annotate({
    description: 'A list of the Pokémon that exist within this Pokémon species.',
    readOnly: true,
  }),
})

export type PokemonSpeciesDetail = Schema.Schema.Type<typeof PokemonSpeciesDetailSchema>

export const RegionNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type RegionName = Schema.Schema.Type<typeof RegionNameSchema>

export const RegionDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  locations: Schema.Array(LocationSummarySchema).annotate({
    description: 'A list of locations that can be found in this region.',
    readOnly: true,
  }),
  main_generation: Schema.Union([GenerationSummarySchema, Schema.Null]).annotate({
    description: 'The generation this region was introduced in.',
    readOnly: true,
  }),
  names: Schema.Array(RegionNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokedexes: Schema.Array(PokedexSummarySchema).annotate({
    description: 'A list of pokédexes that catalogue Pokémon in this region.',
    readOnly: true,
  }),
  version_groups: Schema.Array(VersionGroupSummarySchema).annotate({
    description: 'A list of version groups where this region can be visited.',
    readOnly: true,
  }),
})

export type RegionDetail = Schema.Schema.Type<typeof RegionDetailSchema>

export const StatAffectingMovesSchema = Schema.Struct({
  increase: Schema.Array(MoveStatChangeSchema).annotate({
    description: 'A list of moves and how they change the referenced stat.',
  }),
  decrease: Schema.Array(MoveStatChangeSchema).annotate({
    description: 'A list of moves and how they change the referenced stat.',
  }),
})

export type StatAffectingMoves = Schema.Schema.Type<typeof StatAffectingMovesSchema>

export const StatAffectingNaturesSchema = Schema.Struct({
  increase: Schema.Array(NatureSummarySchema).annotate({
    description: 'A list of natures and how they change the referenced stat.',
  }),
  decrease: Schema.Array(NatureSummarySchema).annotate({
    description: 'A list of nature sand how they change the referenced stat.',
  }),
})

export type StatAffectingNatures = Schema.Schema.Type<typeof StatAffectingNaturesSchema>

export const StatNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type StatName = Schema.Schema.Type<typeof StatNameSchema>

export const StatDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'ID the games use for this stat.' }),
  is_battle_only: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this stat only exists within a battle.' }),
  ),
  affecting_moves: StatAffectingMovesSchema.annotate({
    description: 'A detail of moves which affect this stat positively or negatively.',
    readOnly: true,
  }),
  affecting_natures: StatAffectingNaturesSchema.annotate({
    description: 'A detail of natures which affect this stat positively or negatively.',
    readOnly: true,
  }),
  affecting_items: Schema.Array(ItemSummarySchema).annotate({
    description: 'Items that affect this stat, such as vitamins and battle items.',
    readOnly: true,
  }),
  characteristics: Schema.Array(CharacteristicSummarySchema).annotate({
    description:
      'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
    readOnly: true,
  }),
  move_damage_class: Schema.Union([MoveDamageClassSummarySchema, Schema.Null]).annotate({
    description: 'The class of damage this stat is directly related to.',
  }),
  names: Schema.Array(StatNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
})

export type StatDetail = Schema.Schema.Type<typeof StatDetailSchema>

export const SuperContestEffectFlavorTextSchema = Schema.Struct({
  flavor_text: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 500, {
      expected: 'a string of at most 500 characters',
    }),
  ).annotate({
    description: 'The localized flavor text for an API resource in a specific language.',
  }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type SuperContestEffectFlavorText = Schema.Schema.Type<
  typeof SuperContestEffectFlavorTextSchema
>

export const SuperContestEffectDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  appeal: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(32767),
  ).annotate({ description: 'The level of appeal this super contest effect has.' }),
  flavor_text_entries: Schema.Array(SuperContestEffectFlavorTextSchema).annotate({
    description: 'The flavor text of this super contest effect listed in different languages.',
    readOnly: true,
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that have the effect when used in super contests.',
    readOnly: true,
  }),
})

export type SuperContestEffectDetail = Schema.Schema.Type<typeof SuperContestEffectDetailSchema>

export const TypeRelationshipsSchema = Schema.Struct({
  no_damage_to: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types this type has no effect on.',
  }),
  half_damage_to: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types this type is not very effect against.',
  }),
  double_damage_to: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types this type is very effect against.',
  }),
  no_damage_from: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types that have no effect on this type.',
  }),
  half_damage_from: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types that are not very effective against this type.',
  }),
  double_damage_from: Schema.Array(TypeSummarySchema).annotate({
    description: 'A list of types that are very effective against this type.',
  }),
})

export type TypeRelationships = Schema.Schema.Type<typeof TypeRelationshipsSchema>

export const TypePastRelationshipsSchema = Schema.Struct({
  generation: GenerationSummarySchema.annotate({
    description: 'The last generation in which the referenced type had the listed damage relations',
  }),
  damage_relations: TypeRelationshipsSchema.annotate({
    description:
      'The damage relations the referenced type had up to and including the listed generation',
  }),
})

export type TypePastRelationships = Schema.Schema.Type<typeof TypePastRelationshipsSchema>

export const TypeGameIndexSchema = Schema.Struct({
  game_index: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(2147483647),
  ).annotate({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation relevent to this game index.',
  }),
})

export type TypeGameIndex = Schema.Schema.Type<typeof TypeGameIndexSchema>

export const TypeNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type TypeName = Schema.Schema.Type<typeof TypeNameSchema>

export const TypePokemonSchema = Schema.Struct({
  slot: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(2),
  ).annotate({ description: "The order the Pokémon's types are listed in." }),
  pokemon: PokemonSummarySchema.annotate({
    description: 'The Pokémon that has the referenced type.',
  }),
})

export type TypePokemon = Schema.Schema.Type<typeof TypePokemonSchema>

export const TypeGameSpriteSchema = Schema.Struct({
  name_icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL of the icon displaying the type name in this game, or null if unavailable.',
    }),
  ),
  symbol_icon: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'The URL of the type symbol icon in this game, or null if unavailable.',
    }),
  ),
})

export type TypeGameSprite = Schema.Schema.Type<typeof TypeGameSpriteSchema>

export const TypeDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  damage_relations: TypeRelationshipsSchema.annotate({
    description: 'A detail of how effective this type is toward others and vice versa.',
    readOnly: true,
  }),
  past_damage_relations: Schema.Array(TypePastRelationshipsSchema).annotate({
    description:
      'A list of details of how effective this type was toward others and vice versa in previous generations',
    readOnly: true,
  }),
  game_indices: Schema.Array(TypeGameIndexSchema).annotate({
    description: 'A list of game indices relevent to this item by generation.',
    readOnly: true,
  }),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation this type was introduced in.',
  }),
  move_damage_class: Schema.Union([MoveDamageClassSummarySchema, Schema.Null]).annotate({
    description: 'The class of damage inflicted by this type.',
  }),
  names: Schema.Array(TypeNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  pokemon: Schema.Array(TypePokemonSchema).annotate({
    description: 'A list of details of Pokémon that have this type.',
    readOnly: true,
  }),
  moves: Schema.Array(MoveSummarySchema).annotate({
    description: 'A list of moves that have this type.',
    readOnly: true,
  }),
  sprites: Schema.Record(
    Schema.String,
    Schema.Record(Schema.String, TypeGameSpriteSchema),
  ).annotate({
    description:
      'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
    readOnly: true,
  }),
}).annotate({ description: 'Serializer for the Type resource' })

export type TypeDetail = Schema.Schema.Type<typeof TypeDetailSchema>

export const VersionNameSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.annotate({ description: 'The language this name is in.' }),
})

export type VersionName = Schema.Schema.Type<typeof VersionNameSchema>

export const VersionDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  names: Schema.Array(VersionNameSchema).annotate({
    description: 'The name of this resource listed in different languages.',
    readOnly: true,
  }),
  version_group: VersionGroupSummarySchema.annotate({
    description: 'The version group this version belongs to.',
  }),
}).annotate({
  description:
    "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
})

export type VersionDetail = Schema.Schema.Type<typeof VersionDetailSchema>

export const VersionGroupDetailSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The identifier for this resource.',
    readOnly: true,
  }),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The name for this resource.' }),
  order: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1),
        Schema.isLessThanOrEqualTo(32767),
      ),
    ).annotate({
      description:
        'Order for sorting. Almost by date of release, except similar versions are grouped together.',
    }),
  ),
  generation: GenerationSummarySchema.annotate({
    description: 'The generation this version was introduced in.',
  }),
  move_learn_methods: Schema.Array(MoveLearnMethodSummarySchema).annotate({
    description: 'A list of methods in which Pokémon can learn moves in this version group.',
    readOnly: true,
  }),
  pokedexes: Schema.Array(PokedexSummarySchema).annotate({
    description: 'A list of Pokédexes introduces in this version group.',
    readOnly: true,
  }),
  regions: Schema.Array(RegionSummarySchema).annotate({
    description: 'A list of regions that can be visited in this version group.',
    readOnly: true,
  }),
  versions: Schema.Array(VersionSummarySchema).annotate({
    description: 'The versions this version group owns.',
    readOnly: true,
  }),
})

export type VersionGroupDetail = Schema.Schema.Type<typeof VersionGroupDetailSchema>

export const getApiV2MetaIndexHandler = defineHandler({
  response: Schema.toStandardSchemaV1(PokeapiMetaResponseSchema),
})

export const getApiV2AbilityIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedAbilitySummaryListSchema),
})

export const getApiV2AbilityIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(AbilityDetailSchema),
})

export const getApiV2BerryIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBerrySummaryListSchema),
})

export const getApiV2BerryIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BerryDetailSchema),
})

export const getApiV2BerryFirmnessIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBerryFirmnessSummaryListSchema),
})

export const getApiV2BerryFirmnessIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BerryFirmnessDetailSchema),
})

export const getApiV2BerryFlavorIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedBerryFlavorSummaryListSchema),
})

export const getApiV2BerryFlavorIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BerryFlavorDetailSchema),
})

export const getApiV2CharacteristicIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCharacteristicSummaryListSchema),
})

export const getApiV2CharacteristicIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CharacteristicDetailSchema),
})

export const getApiV2ContestTypeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedContestTypeSummaryListSchema),
})

export const getApiV2ContestTypeIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContestTypeDetailSchema),
})

export const getApiV2ContestEffectIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedContestEffectSummaryListSchema),
})

export const getApiV2ContestEffectIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ContestEffectDetailSchema),
})

export const getApiV2EggGroupIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEggGroupSummaryListSchema),
})

export const getApiV2EggGroupIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EggGroupDetailSchema),
})

export const getApiV2EncounterMethodIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEncounterMethodSummaryListSchema),
})

export const getApiV2EncounterMethodIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EncounterMethodDetailSchema),
})

export const getApiV2EncounterConditionIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEncounterConditionSummaryListSchema),
})

export const getApiV2EncounterConditionIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EncounterConditionDetailSchema),
})

export const getApiV2EncounterConditionValueIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEncounterConditionValueSummaryListSchema),
})

export const getApiV2EncounterConditionValueIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EncounterConditionValueDetailSchema),
})

export const getApiV2EvolutionChainIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEvolutionChainSummaryListSchema),
})

export const getApiV2EvolutionChainIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EvolutionChainDetailSchema),
})

export const getApiV2EvolutionTriggerIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEvolutionTriggerSummaryListSchema),
})

export const getApiV2EvolutionTriggerIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EvolutionTriggerDetailSchema),
})

export const getApiV2EvolutionVariableIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedEvolutionVariableSummaryListSchema),
})

export const getApiV2EvolutionVariableIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(EvolutionVariableDetailSchema),
})

export const getApiV2GenerationIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedGenerationSummaryListSchema),
})

export const getApiV2GenerationIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GenerationDetailSchema),
})

export const getApiV2GenderIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedGenderSummaryListSchema),
})

export const getApiV2GenderIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GenderDetailSchema),
})

export const getApiV2GrowthRateIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedGrowthRateSummaryListSchema),
})

export const getApiV2GrowthRateIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(GrowthRateDetailSchema),
})

export const getApiV2ItemIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedItemSummaryListSchema),
})

export const getApiV2ItemIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemDetailSchema),
})

export const getApiV2ItemCategoryIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedItemCategorySummaryListSchema),
})

export const getApiV2ItemCategoryIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemCategoryDetailSchema),
})

export const getApiV2ItemAttributeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedItemAttributeSummaryListSchema),
})

export const getApiV2ItemAttributeIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemAttributeDetailSchema),
})

export const getApiV2ItemFlingEffectIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedItemFlingEffectSummaryListSchema),
})

export const getApiV2ItemFlingEffectIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemFlingEffectDetailSchema),
})

export const getApiV2ItemPocketIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedItemPocketSummaryListSchema),
})

export const getApiV2ItemPocketIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(ItemPocketDetailSchema),
})

export const getApiV2CurrencyIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedCurrencySummaryListSchema),
})

export const getApiV2CurrencyIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(CurrencyDetailSchema),
})

export const getApiV2LanguageIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedLanguageSummaryListSchema),
})

export const getApiV2LanguageIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LanguageDetailSchema),
})

export const getApiV2LocationIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedLocationSummaryListSchema),
})

export const getApiV2LocationIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(LocationDetailSchema),
})

export const getApiV2LocationAreaIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedLocationAreaSummaryListSchema),
})

export const getApiV2LocationAreaIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(LocationAreaDetailSchema),
})

export const getApiV2MachineIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMachineSummaryListSchema),
})

export const getApiV2MachineIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MachineDetailSchema),
})

export const getApiV2MoveIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveSummaryListSchema),
})

export const getApiV2MoveIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveDetailSchema),
})

export const getApiV2MoveAilmentIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveMetaAilmentSummaryListSchema),
})

export const getApiV2MoveAilmentIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveMetaAilmentDetailSchema),
})

export const getApiV2MoveBattleStyleIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveBattleStyleSummaryListSchema),
})

export const getApiV2MoveBattleStyleIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveBattleStyleDetailSchema),
})

export const getApiV2MoveCategoryIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveMetaCategorySummaryListSchema),
})

export const getApiV2MoveCategoryIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveMetaCategoryDetailSchema),
})

export const getApiV2MoveDamageClassIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveDamageClassSummaryListSchema),
})

export const getApiV2MoveDamageClassIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveDamageClassDetailSchema),
})

export const getApiV2MoveLearnMethodIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveLearnMethodSummaryListSchema),
})

export const getApiV2MoveLearnMethodIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveLearnMethodDetailSchema),
})

export const getApiV2MoveTargetIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedMoveTargetSummaryListSchema),
})

export const getApiV2MoveTargetIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(MoveTargetDetailSchema),
})

export const getApiV2NatureIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedNatureSummaryListSchema),
})

export const getApiV2NatureIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(NatureDetailSchema),
})

export const getApiV2PalParkAreaIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPalParkAreaSummaryListSchema),
})

export const getApiV2PalParkAreaIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PalParkAreaDetailSchema),
})

export const getApiV2PokedexIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokedexSummaryListSchema),
})

export const getApiV2PokedexIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokedexDetailSchema),
})

export const getApiV2PokemonIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonSummaryListSchema),
})

export const getApiV2PokemonIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonDetailSchema),
})

export const getApiV2PokemonColorIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonColorSummaryListSchema),
})

export const getApiV2PokemonColorIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonColorDetailSchema),
})

export const getApiV2PokemonFormIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonFormSummaryListSchema),
})

export const getApiV2PokemonFormIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonFormDetailSchema),
})

export const getApiV2PokemonHabitatIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonHabitatSummaryListSchema),
})

export const getApiV2PokemonHabitatIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonHabitatDetailSchema),
})

export const getApiV2PokemonShapeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonShapeSummaryListSchema),
})

export const getApiV2PokemonShapeIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonShapeDetailSchema),
})

export const getApiV2PokemonSpeciesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokemonSpeciesSummaryListSchema),
})

export const getApiV2PokemonSpeciesIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokemonSpeciesDetailSchema),
})

export const getApiV2PokeathlonStatIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedPokeathlonStatSummaryListSchema),
})

export const getApiV2PokeathlonStatIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(PokeathlonStatDetailSchema),
})

export const getApiV2RegionIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedRegionSummaryListSchema),
})

export const getApiV2RegionIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RegionDetailSchema),
})

export const getApiV2StatIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedStatSummaryListSchema),
})

export const getApiV2StatIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(StatDetailSchema),
})

export const getApiV2SuperContestEffectIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedSuperContestEffectSummaryListSchema),
})

export const getApiV2SuperContestEffectIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(SuperContestEffectDetailSchema),
})

export const getApiV2TypeIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedTypeSummaryListSchema),
})

export const getApiV2TypeIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(TypeDetailSchema),
})

export const getApiV2VersionIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedVersionSummaryListSchema),
})

export const getApiV2VersionIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(VersionDetailSchema),
})

export const getApiV2VersionGroupIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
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
      offset: Schema.optionalKey(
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
      q: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedVersionGroupSummaryListSchema),
})

export const getApiV2VersionGroupIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(VersionGroupDetailSchema),
})

export const getApiV2PokemonPokemonIdEncountersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      pokemon_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PokemonEncounterResponseSchema)),
})
