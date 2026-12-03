import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const VersionGroupSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type VersionGroupSummary = typeof VersionGroupSummarySchema.infer

export const LanguageSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type LanguageSummary = typeof LanguageSummarySchema.infer

export const AbilityChangeEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type AbilityChangeEffectText = typeof AbilityChangeEffectTextSchema.infer

export const AbilityChangeSchema = type({
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which the previous effect of this ability originated.',
  ),
  effect_entries: type(AbilityChangeEffectTextSchema)
    .array()
    .describe('The previous effect of this ability listed in different languages.'),
})

export type AbilityChange = typeof AbilityChangeSchema.infer

export const GenerationSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type GenerationSummary = typeof GenerationSummarySchema.infer

export const AbilityNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type AbilityName = typeof AbilityNameSchema.infer

export const AbilityEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  short_effect: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The localized effect text in brief.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type AbilityEffectText = typeof AbilityEffectTextSchema.infer

export const AbilityFlavorTextSchema = type({
  flavor_text: type('string').describe(
    'The localized name for an API resource in a specific language.',
  ),
  language: LanguageSummarySchema.describe('The language this text resource is in.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group that uses this flavor text.',
  ),
})

export type AbilityFlavorText = typeof AbilityFlavorTextSchema.infer

export const PokemonSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonSummary = typeof PokemonSummarySchema.infer

export const AbilityPokemonDetailSchema = type({
  'is_hidden?': type('boolean').describe(
    'Whether or not this a hidden ability for the referenced Pokémon.',
  ),
  slot: type('number.integer >= 1 & number.integer <= 3').describe(
    "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
  ),
  pokemon: PokemonSummarySchema.describe('The Pokémon this ability could belong to.'),
})

export type AbilityPokemonDetail = typeof AbilityPokemonDetailSchema.infer

export const AbilityDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'is_main_series?': type('boolean').describe(
    'Whether or not this ability originated in the main series of the video games.',
  ),
  generation: GenerationSummarySchema.describe('The generation this ability originated in.'),
  names: type(AbilityNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  effect_entries: type(AbilityEffectTextSchema)
    .array()
    .describe('The effect of this ability listed in different languages.'),
  effect_changes: type(AbilityChangeSchema)
    .array()
    .describe('The list of previous effects this ability has had across version groups.'),
  flavor_text_entries: type(AbilityFlavorTextSchema)
    .array()
    .describe('The flavor text of this ability listed in different languages.'),
  pokemon: type(AbilityPokemonDetailSchema)
    .array()
    .describe('A list of Pokémon that could potentially have this ability.'),
})

export type AbilityDetail = typeof AbilityDetailSchema.infer

export const AbilitySummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type AbilitySummary = typeof AbilitySummarySchema.infer

export const BerryFirmnessSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type BerryFirmnessSummary = typeof BerryFirmnessSummarySchema.infer

export const BerryFlavorSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type BerryFlavorSummary = typeof BerryFlavorSummarySchema.infer

export const BerryFlavorMapSchema = type({
  potency: type('number.integer >= 0 & number.integer <= 32767').describe(
    'How powerful the referenced flavor is for this berry.',
  ),
  flavor: BerryFlavorSummarySchema.describe('The referenced berry flavor.'),
})

export type BerryFlavorMap = typeof BerryFlavorMapSchema.infer

export const ItemSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ItemSummary = typeof ItemSummarySchema.infer

export const TypeSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type TypeSummary = typeof TypeSummarySchema.infer

export const BerryDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'growth_time?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
  ),
  'max_harvest?': type('number.integer >= 0 & number.integer <= 15 | null').describe(
    'The maximum number of these berries that can grow on one tree in Generation IV.',
  ),
  'natural_gift_power?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The power of the move "Natural Gift" when used with this Berry.',
  ),
  'size?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The size of this Berry, in millimeters.',
  ),
  'smoothness?': type('number.integer >= 20 & number.integer <= 60 | null').describe(
    'The smoothness of this Berry, used in making Pokéblocks or Poffins.',
  ),
  'soil_dryness?': type('number.integer >= 4 & number.integer <= 35 | null').describe(
    'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
  ),
  firmness: type(BerryFirmnessSummarySchema)
    .or('null')
    .describe('The firmness of this berry, used in making Pokéblocks or Poffins.'),
  flavors: type(BerryFlavorMapSchema)
    .array()
    .describe(
      'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
    ),
  item: ItemSummarySchema.describe(
    'Berries are actually items. This is a reference to the item specific data for this berry.',
  ),
  natural_gift_type: type(TypeSummarySchema)
    .or('null')
    .describe('The type inherited by "Natural Gift" when used with this Berry.'),
})

export type BerryDetail = typeof BerryDetailSchema.infer

export const BerrySummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type BerrySummary = typeof BerrySummarySchema.infer

export const BerryFirmnessNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type BerryFirmnessName = typeof BerryFirmnessNameSchema.infer

export const BerryFirmnessDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  berries: type(BerrySummarySchema).array().describe('A list of the berries with this firmness.'),
  names: type(BerryFirmnessNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type BerryFirmnessDetail = typeof BerryFirmnessDetailSchema.infer

export const BerryFlavorBerryMapSchema = type({
  potency: type('number.integer >= 0 & number.integer <= 32767').describe(
    'How powerful the referenced flavor is for this berry.',
  ),
  berry: BerrySummarySchema.describe('The berry with the referenced flavor.'),
})

export type BerryFlavorBerryMap = typeof BerryFlavorBerryMapSchema.infer

export const ContestTypeSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ContestTypeSummary = typeof ContestTypeSummarySchema.infer

export const BerryFlavorNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type BerryFlavorName = typeof BerryFlavorNameSchema.infer

export const BerryFlavorDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  berries: type(BerryFlavorBerryMapSchema)
    .array()
    .describe('A list of the berries with this flavor.'),
  contest_type: ContestTypeSummarySchema.describe(
    'The contest type that correlates with this berry flavor.',
  ),
  names: type(BerryFlavorNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type BerryFlavorDetail = typeof BerryFlavorDetailSchema.infer

export const CharacteristicDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type CharacteristicDescription = typeof CharacteristicDescriptionSchema.infer

export const StatSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type StatSummary = typeof StatSummarySchema.infer

export const CharacteristicDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  gene_modulo: type('number.integer').describe(
    'The remainder of the highest stat/IV divided by 5.',
  ),
  possible_values: type('number.integer[]').describe(
    'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
  ),
  highest_stat: StatSummarySchema.describe('The stat which results in this characteristic.'),
  descriptions: type(CharacteristicDescriptionSchema)
    .array()
    .describe('The descriptions of this characteristic listed in different languages.'),
})

export type CharacteristicDetail = typeof CharacteristicDetailSchema.infer

export const CharacteristicSummarySchema = type({
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type CharacteristicSummary = typeof CharacteristicSummarySchema.infer

export const ContestEffectEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type ContestEffectEffectText = typeof ContestEffectEffectTextSchema.infer

export const ContestEffectFlavorTextSchema = type({
  flavor_text: type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The localized flavor text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ContestEffectFlavorText = typeof ContestEffectFlavorTextSchema.infer

export const ContestEffectDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  appeal: type('number.integer >= 0 & number.integer <= 32767').describe(
    'The base number of hearts the user of this move gets.',
  ),
  jam: type('number.integer >= 0 & number.integer <= 32767').describe(
    "The base number of hearts the user's opponent loses.",
  ),
  effect_entries: type(ContestEffectEffectTextSchema)
    .array()
    .describe('The result of this contest effect listed in different languages.'),
  flavor_text_entries: type(ContestEffectFlavorTextSchema)
    .array()
    .describe('The flavor text of this contest effect listed in different languages.'),
})

export type ContestEffectDetail = typeof ContestEffectDetailSchema.infer

export const ContestEffectSummarySchema = type({
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ContestEffectSummary = typeof ContestEffectSummarySchema.infer

export const ContestTypeNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this contest.'),
  color: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe("The color associated with this contest's name."),
  language: LanguageSummarySchema.describe('The language that this name is in.'),
})

export type ContestTypeName = typeof ContestTypeNameSchema.infer

export const ContestTypeDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  berry_flavor: BerryFlavorSummarySchema.describe(
    'The berry flavor that correlates with this contest type.',
  ),
  names: type(ContestTypeNameSchema)
    .array()
    .describe('The name of this contest type listed in different languages.'),
})

export type ContestTypeDetail = typeof ContestTypeDetailSchema.infer

export const CurrencyNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type CurrencyName = typeof CurrencyNameSchema.infer

export const CurrencyDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(CurrencyNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type CurrencyDetail = typeof CurrencyDetailSchema.infer

export const CurrencySummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type CurrencySummary = typeof CurrencySummarySchema.infer

export const EggGroupNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EggGroupName = typeof EggGroupNameSchema.infer

export const PokemonSpeciesSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonSpeciesSummary = typeof PokemonSpeciesSummarySchema.infer

export const EggGroupDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(EggGroupNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of all Pokémon species that are members of this egg group.'),
})

export type EggGroupDetail = typeof EggGroupDetailSchema.infer

export const EggGroupSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EggGroupSummary = typeof EggGroupSummarySchema.infer

export const EncounterConditionValueSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EncounterConditionValueSummary = typeof EncounterConditionValueSummarySchema.infer

export const EncounterConditionNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EncounterConditionName = typeof EncounterConditionNameSchema.infer

export const EncounterConditionDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  values: type(EncounterConditionValueSummarySchema)
    .array()
    .describe('A list of possible values for this encounter condition.'),
  names: type(EncounterConditionNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type EncounterConditionDetail = typeof EncounterConditionDetailSchema.infer

export const EncounterConditionSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EncounterConditionSummary = typeof EncounterConditionSummarySchema.infer

export const EncounterConditionValueNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EncounterConditionValueName = typeof EncounterConditionValueNameSchema.infer

export const EncounterConditionValueDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  condition: EncounterConditionSummarySchema.describe(
    'The condition this encounter condition value pertains to.',
  ),
  names: type(EncounterConditionValueNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type EncounterConditionValueDetail = typeof EncounterConditionValueDetailSchema.infer

export const EncounterMethodNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EncounterMethodName = typeof EncounterMethodNameSchema.infer

export const EncounterMethodDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'order?': type('number.integer >= -1 & number.integer <= 32767 | null').describe(
    'A good value for sorting.',
  ),
  names: type(EncounterMethodNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type EncounterMethodDetail = typeof EncounterMethodDetailSchema.infer

export const EncounterMethodSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EncounterMethodSummary = typeof EncounterMethodSummarySchema.infer

export const EncounterPokemonDetailSchema = type({
  'min_perfect_ivs?': type('number.integer >= 0 & number.integer <= 6 | null').describe(
    'The minimum number of perfect IVs, or null if unspecified.',
  ),
  'always_shiny?': type('boolean').describe('Whether the encountered Pokémon is always shiny.'),
  'never_shiny?': type('boolean').describe('Whether the encountered Pokémon can never be shiny.'),
  'is_alpha?': type('boolean').describe('Whether the encountered Pokémon is an alpha Pokémon.'),
})

export type EncounterPokemonDetail = typeof EncounterPokemonDetailSchema.infer

export const EvolutionTriggerSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EvolutionTriggerSummary = typeof EvolutionTriggerSummarySchema.infer

export const MoveSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveSummary = typeof MoveSummarySchema.infer

export const LocationSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type LocationSummary = typeof LocationSummarySchema.infer

export const RegionSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type RegionSummary = typeof RegionSummarySchema.infer

export const PokemonFormSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonFormSummary = typeof PokemonFormSummarySchema.infer

export const NatureSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type NatureSummary = typeof NatureSummarySchema.infer

export const EvolutionVariableSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EvolutionVariableSummary = typeof EvolutionVariableSummarySchema.infer

export const EvolutionConditionExpressionSchema = type({
  expression: type('string').describe(
    "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
  ),
  percentage_chance: type('number | null').describe(
    'Percentage chance of evolution under this condition (0-100)',
  ),
  variables: type(EvolutionVariableSummarySchema)
    .array()
    .describe('Evolution variables referenced in the expression'),
})

export type EvolutionConditionExpression = typeof EvolutionConditionExpressionSchema.infer

export const PokemonEvolutionSchema = type({
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which these evolution requirements apply.',
  ),
  'is_default?': type('boolean').describe(
    "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
  ),
  item: type(ItemSummarySchema)
    .or('null')
    .describe('The item required to cause evolution this into Pokémon species.'),
  trigger: EvolutionTriggerSummarySchema.describe(
    'The type of event that triggers evolution into this Pokémon species.',
  ),
  'gender?': type('number.integer | null').describe(
    'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
  ),
  held_item: type(ItemSummarySchema)
    .or('null')
    .describe(
      'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
    ),
  known_move: type(MoveSummarySchema)
    .or('null')
    .describe(
      'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  known_move_type: type(TypeSummarySchema)
    .or('null')
    .describe(
      'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  location: type(LocationSummarySchema)
    .or('null')
    .describe('The location the evolution must be triggered at.'),
  'min_level?': type('number.integer >= 1 & number.integer <= 100 | null').describe(
    'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
  ),
  'min_happiness?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
  ),
  'min_beauty?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
  ),
  'min_affection?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
  ),
  'near_special_rock?': type('boolean').describe(
    'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
  ),
  'needs_multiplayer?': type('boolean').describe(
    'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
  ),
  'needs_overworld_rain?': type('boolean').describe(
    'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
  ),
  party_species: type(PokemonSpeciesSummarySchema)
    .or('null')
    .describe(
      'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
    ),
  party_type: type(TypeSummarySchema)
    .or('null')
    .describe(
      'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
    ),
  'relative_physical_stats?': type('number.integer >= -1 & number.integer <= 1 | null').describe(
    "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
  ),
  'time_of_day?': type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The required time of day. Day or night.'),
  trade_species: type(PokemonSpeciesSummarySchema)
    .or('null')
    .describe('Pokémon species for which this one must be traded.'),
  'turn_upside_down?': type('boolean').describe(
    'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
  ),
  region: type(RegionSummarySchema)
    .or('null')
    .describe('The required region in which this evolution can occur.'),
  required_pokemon_form: type(PokemonFormSummarySchema)
    .or('null')
    .describe('The Pokémon form required before evolving, or null if unrestricted.'),
  evolved_pokemon_form: type(PokemonFormSummarySchema)
    .or('null')
    .describe('The Pokémon form produced by this evolution, or null if unspecified.'),
  used_move: type(MoveSummarySchema)
    .or('null')
    .describe(
      'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  'min_move_count?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
  ),
  'min_steps?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
  ),
  'min_damage_taken?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
  ),
  allowed_natures: type(type(NatureSummarySchema).array())
    .or('null')
    .describe('The natures that allow this evolution, or null if unrestricted.'),
  condition_expression: type(EvolutionConditionExpressionSchema)
    .or('null')
    .describe(
      'An additional evolution condition expressed in reverse Polish notation, or null if none.',
    ),
})

export type PokemonEvolution = typeof PokemonEvolutionSchema.infer

export const EvolutionChainLinkSchema = scope({
  PokemonSpeciesSummarySchema: PokemonSpeciesSummarySchema,
  PokemonEvolutionSchema: PokemonEvolutionSchema,
  EvolutionChainLinkSchema: {
    is_baby: [
      'boolean',
      '@',
      'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
    ],
    species: [
      'PokemonSpeciesSummarySchema',
      '@',
      'The Pokémon species at this point in the evolution chain.',
    ],
    evolution_details: [
      'PokemonEvolutionSchema[]',
      '@',
      'All details regarding the specific details of the referenced Pokémon species evolution.',
    ],
    evolves_to: ['EvolutionChainLinkSchema[]', '@', 'A List of chain objects.'],
  },
}).export().EvolutionChainLinkSchema

export type EvolutionChainLink = typeof EvolutionChainLinkSchema.infer

export const EvolutionChainDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  baby_trigger_item: type(ItemSummarySchema)
    .or('null')
    .describe(
      'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
    ),
  chain: EvolutionChainLinkSchema.describe(
    'The base chain link object. Each link contains evolution details for a Pokémon in the chain. Each link references the next Pokémon in the natural evolution order.',
  ),
})

export type EvolutionChainDetail = typeof EvolutionChainDetailSchema.infer

export const EvolutionChainSummarySchema = type({
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type EvolutionChainSummary = typeof EvolutionChainSummarySchema.infer

export const EvolutionTriggerNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EvolutionTriggerName = typeof EvolutionTriggerNameSchema.infer

export const EvolutionTriggerDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(EvolutionTriggerNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of pokemon species that result from this evolution trigger.'),
})

export type EvolutionTriggerDetail = typeof EvolutionTriggerDetailSchema.infer

export const EvolutionVariableDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EvolutionVariableDescription = typeof EvolutionVariableDescriptionSchema.infer

export const EvolutionVariableNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type EvolutionVariableName = typeof EvolutionVariableNameSchema.infer

export const EvolutionVariableDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  symbol: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('The symbol used for this variable in evolution condition expressions.'),
  'data_type?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The data type of this variable.'),
  'source?': type('string')
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('The source of the variable value.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which this variable was introduced.',
  ),
  names: type(EvolutionVariableNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  descriptions: type(EvolutionVariableDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
})

export type EvolutionVariableDetail = typeof EvolutionVariableDetailSchema.infer

export const ExperienceSchema = type({
  level: type('number.integer >= 1 & number.integer <= 100').describe('The level gained.'),
  experience: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The amount of experience required to reach the referenced level.',
  ),
})

export type Experience = typeof ExperienceSchema.infer

export const GenderPokemonSpeciesSchema = type({
  rate: type('number.integer').describe(
    'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
  ),
  pokemon_species: PokemonSpeciesSummarySchema.describe(
    'A Pokémon species that can be the referenced gender.',
  ),
})

export type GenderPokemonSpecies = typeof GenderPokemonSpeciesSchema.infer

export const GenderDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  pokemon_species_details: type(GenderPokemonSpeciesSchema)
    .array()
    .describe(
      'A list of Pokémon species that can be this gender and how likely it is that they will be.',
    ),
  required_for_evolution: type(PokemonSpeciesSummarySchema)
    .array()
    .describe(
      'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
    ),
})

export type GenderDetail = typeof GenderDetailSchema.infer

export const GenderSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type GenderSummary = typeof GenderSummarySchema.infer

export const GenerationNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type GenerationName = typeof GenerationNameSchema.infer

export const GenerationDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  abilities: type(AbilitySummarySchema)
    .array()
    .describe('A list of abilities that were introduced in this generation.'),
  main_region: RegionSummarySchema.describe('The main region travelled in this generation.'),
  moves: type(MoveSummarySchema)
    .array()
    .describe('A list of moves that were introduced in this generation.'),
  names: type(GenerationNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of Pokémon species that were introduced in this generation.'),
  types: type(TypeSummarySchema)
    .array()
    .describe('A list of types that were introduced in this generation.'),
  version_groups: type(VersionGroupSummarySchema)
    .array()
    .describe('A list of version groups that were introduced in this generation.'),
})

export type GenerationDetail = typeof GenerationDetailSchema.infer

export const GrowthRateDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type GrowthRateDescription = typeof GrowthRateDescriptionSchema.infer

export const GrowthRateDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  formula: type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The formula used to calculate the rate at which the Pokémon species gains level.'),
  descriptions: type(GrowthRateDescriptionSchema)
    .array()
    .describe('The descriptions of this characteristic listed in different languages.'),
  levels: type(ExperienceSchema)
    .array()
    .describe(
      'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
    ),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of Pokémon species that gain levels at this growth rate.'),
})

export type GrowthRateDetail = typeof GrowthRateDetailSchema.infer

export const GrowthRateSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type GrowthRateSummary = typeof GrowthRateSummarySchema.infer

export const ItemAttributeDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemAttributeDescription = typeof ItemAttributeDescriptionSchema.infer

export const ItemAttributeNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemAttributeName = typeof ItemAttributeNameSchema.infer

export const ItemAttributeDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  descriptions: type(ItemAttributeDescriptionSchema)
    .array()
    .describe('The description of this item attribute listed in different languages.'),
  items: type(ItemSummarySchema).array().describe('A list of items that have this attribute.'),
  names: type(ItemAttributeNameSchema)
    .array()
    .describe('The name of this item attribute listed in different languages.'),
})

export type ItemAttributeDetail = typeof ItemAttributeDetailSchema.infer

export const ItemAttributeSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ItemAttributeSummary = typeof ItemAttributeSummarySchema.infer

export const ItemCategoryNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemCategoryName = typeof ItemCategoryNameSchema.infer

export const ItemPocketSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ItemPocketSummary = typeof ItemPocketSummarySchema.infer

export const ItemCategoryDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  items: type(ItemSummarySchema)
    .array()
    .describe('A list of items that are a part of this category.'),
  names: type(ItemCategoryNameSchema)
    .array()
    .describe('The name of this item category listed in different languages.'),
  pocket: ItemPocketSummarySchema.describe('The pocket items in this category would be put in.'),
})

export type ItemCategoryDetail = typeof ItemCategoryDetailSchema.infer

export const ItemCategorySummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ItemCategorySummary = typeof ItemCategorySummarySchema.infer

export const ItemFlingEffectSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type ItemFlingEffectSummary = typeof ItemFlingEffectSummarySchema.infer

export const ItemEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  short_effect: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The localized effect text in brief.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type ItemEffectText = typeof ItemEffectTextSchema.infer

export const ItemFlavorTextSchema = type({
  text: type('string').describe(
    'The localized flavor text for an API resource in a specific language.',
  ),
  version_group: VersionGroupSummarySchema.describe(
    'The version group which uses this flavor text.',
  ),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemFlavorText = typeof ItemFlavorTextSchema.infer

export const ItemGameIndexSchema = type({
  game_index: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The internal id of an API resource within game data.',
  ),
  generation: GenerationSummarySchema.describe('The generation relevent to this game index.'),
})

export type ItemGameIndex = typeof ItemGameIndexSchema.infer

export const ItemPriceSchema = type({
  'purchase_price?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'The purchase price in this currency and version group, or null if unavailable.',
  ),
  'sell_price?': type('number.integer >= 0 & number.integer <= 2147483647 | null').describe(
    'The sell price in this currency and version group, or null if unavailable.',
  ),
  currency: CurrencySummarySchema.describe('The currency used for this price.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group to which this price applies.',
  ),
})

export type ItemPrice = typeof ItemPriceSchema.infer

export const ItemNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemName = typeof ItemNameSchema.infer

export const VersionSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type VersionSummary = typeof VersionSummarySchema.infer

export const PokemonHeldItemVersionSchema = type({
  rarity: type('number.integer').describe('How often the item is held.'),
  version: VersionSummarySchema.describe('The version in which the item is held.'),
})

export type PokemonHeldItemVersion = typeof PokemonHeldItemVersionSchema.infer

export const PokemonHeldItemSchema = type({
  pokemon: PokemonSummarySchema.describe('The Pokémon that holds this item.'),
  version_details: type(PokemonHeldItemVersionSchema)
    .array()
    .describe('The details for the version that this item is held in by the Pokémon.'),
})

export type PokemonHeldItem = typeof PokemonHeldItemSchema.infer

export const ItemSpritesSchema = type({
  default: type('string | null').describe('The default depiction of this item.'),
})

export type ItemSprites = typeof ItemSpritesSchema.infer

export const MachineSummarySchema = type({
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MachineSummary = typeof MachineSummarySchema.infer

export const ItemMachineSchema = type({
  machine: MachineSummarySchema.describe('The machine that teaches a move from an item.'),
  version_group: VersionGroupSummarySchema.describe('The version group of this specific machine.'),
})

export type ItemMachine = typeof ItemMachineSchema.infer

export const ItemDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'fling_power?': type('number.integer >= 0 & number.integer <= 130 | null').describe(
    'The power of the move Fling when used with this item.',
  ),
  fling_effect: type(ItemFlingEffectSummarySchema)
    .or('null')
    .describe('The effect of the move Fling when used with this item.'),
  attributes: type(ItemAttributeSummarySchema)
    .array()
    .describe('A list of attributes this item has.'),
  category: ItemCategorySummarySchema.describe('The category of items this item falls into.'),
  effect_entries: type(ItemEffectTextSchema)
    .array()
    .describe('The effect of this ability listed in different languages.'),
  flavor_text_entries: type(ItemFlavorTextSchema)
    .array()
    .describe('The flavor text of this ability listed in different languages.'),
  game_indices: type(ItemGameIndexSchema)
    .array()
    .describe('A list of game indices relevent to this item by generation.'),
  prices: type(ItemPriceSchema)
    .array()
    .describe(
      'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
    ),
  names: type(ItemNameSchema)
    .array()
    .describe('The name of this item listed in different languages.'),
  held_by_pokemon: type(PokemonHeldItemSchema)
    .array()
    .describe('A list of Pokémon that might be found in the wild holding this item.'),
  sprites: ItemSpritesSchema.describe('A set of sprites used to depict this item in the game.'),
  baby_trigger_for: type(EvolutionChainSummarySchema)
    .or('null')
    .describe('An evolution chain this item requires to produce a bay during mating.'),
  machines: type(ItemMachineSchema)
    .array()
    .describe('A list of the machines related to this item.'),
})

export type ItemDetail = typeof ItemDetailSchema.infer

export const ItemFlingEffectEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type ItemFlingEffectEffectText = typeof ItemFlingEffectEffectTextSchema.infer

export const ItemFlingEffectDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  effect_entries: type(ItemFlingEffectEffectTextSchema)
    .array()
    .describe('The result of this fling effect listed in different languages.'),
  items: type(ItemSummarySchema).array().describe('A list of items that have this fling effect.'),
})

export type ItemFlingEffectDetail = typeof ItemFlingEffectDetailSchema.infer

export const ItemPocketNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type ItemPocketName = typeof ItemPocketNameSchema.infer

export const ItemPocketDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  categories: type(ItemCategorySummarySchema)
    .array()
    .describe('A list of item categories that are relevant to this item pocket.'),
  names: type(ItemPocketNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type ItemPocketDetail = typeof ItemPocketDetailSchema.infer

export const LanguageNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type LanguageName = typeof LanguageNameSchema.infer

export const LanguageDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'official?': type('boolean').describe('Whether or not the games are published in this language.'),
  iso639: type('string')
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe(
      'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
    ),
  iso3166: type('string')
    .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
    .describe(
      'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
    ),
  names: type(LanguageNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type LanguageDetail = typeof LanguageDetailSchema.infer

export const LocationAreaEncounterVersionDetailSchema = type({
  rate: type('number.integer').describe('The chance of an encounter to occur.'),
  version: VersionSummarySchema.describe(
    'The version of the game in which the encounter can occur with the given chance.',
  ),
})

export type LocationAreaEncounterVersionDetail =
  typeof LocationAreaEncounterVersionDetailSchema.infer

export const LocationAreaEncounterRateSchema = type({
  encounter_method: EncounterMethodSummarySchema.describe(
    'The method in which Pokémon may be encountered in an area..',
  ),
  version_details: type(LocationAreaEncounterVersionDetailSchema)
    .array()
    .describe('The chance of the encounter to occur on a version of the game.'),
})

export type LocationAreaEncounterRate = typeof LocationAreaEncounterRateSchema.infer

export const LocationAreaNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type LocationAreaName = typeof LocationAreaNameSchema.infer

export const LocationAreaEncounterDetailSchema = type({
  min_level: type('number.integer').describe(
    'The lowest level the Pokémon could be encountered at.',
  ),
  max_level: type('number.integer').describe(
    'The highest level the Pokémon could be encountered at.',
  ),
  'chance?': type('number.integer').describe('Percent chance that this encounter will occur.'),
  'method?': EncounterMethodSummarySchema.describe('The method by which this encounter happens.'),
  condition_values: type(EncounterConditionValueSummarySchema)
    .array()
    .describe('A list of condition values that must be in effect for this encounter to occur.'),
  pokemon_details: type(EncounterPokemonDetailSchema)
    .or('null')
    .describe('Additional properties of the encountered Pokémon, or null if unspecified.'),
})

export type LocationAreaEncounterDetail = typeof LocationAreaEncounterDetailSchema.infer

export const LocationAreaPokemonEncounterVersionSchema = type({
  version: VersionSummarySchema.describe('The game version this encounter happens in.'),
  max_chance: type('number.integer').describe('The total percentage of all encounter potential.'),
  encounter_details: type(LocationAreaEncounterDetailSchema)
    .array()
    .describe('A list of encounters and their specifics.'),
})

export type LocationAreaPokemonEncounterVersion =
  typeof LocationAreaPokemonEncounterVersionSchema.infer

export const LocationAreaPokemonEncounterSchema = type({
  pokemon: PokemonSummarySchema.describe('The Pokémon being encountered.'),
  version_details: type(LocationAreaPokemonEncounterVersionSchema)
    .array()
    .describe(
      'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
    ),
})

export type LocationAreaPokemonEncounter = typeof LocationAreaPokemonEncounterSchema.infer

export const LocationAreaDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  game_index: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The internal id of an API resource within game data.',
  ),
  encounter_method_rates: type(LocationAreaEncounterRateSchema)
    .array()
    .describe(
      'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
    ),
  location: LocationSummarySchema.describe('The region this location area can be found in.'),
  names: type(LocationAreaNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_encounters: type(LocationAreaPokemonEncounterSchema)
    .array()
    .describe(
      'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
    ),
})

export type LocationAreaDetail = typeof LocationAreaDetailSchema.infer

export const LocationAreaSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type LocationAreaSummary = typeof LocationAreaSummarySchema.infer

export const LocationNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type LocationName = typeof LocationNameSchema.infer

export const LocationGameIndexSchema = type({
  game_index: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The internal id of an API resource within game data.',
  ),
  generation: GenerationSummarySchema.describe('The generation relevent to this game index.'),
})

export type LocationGameIndex = typeof LocationGameIndexSchema.infer

export const LocationDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  region: type(RegionSummarySchema)
    .or('null')
    .describe('The region this location can be found in.'),
  names: type(LocationNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  game_indices: type(LocationGameIndexSchema)
    .array()
    .describe('A list of game indices relevent to this location by generation.'),
  areas: type(LocationAreaSummarySchema)
    .array()
    .describe('Areas that can be found within this location.'),
})

export type LocationDetail = typeof LocationDetailSchema.infer

export const MachineDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  item: ItemSummarySchema.describe('The TM or HM item that corresponds to this machine.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group that this machine applies to.',
  ),
  move: MoveSummarySchema.describe('The move that is taught by this machine.'),
})

export type MachineDetail = typeof MachineDetailSchema.infer

export const MoveBattleStyleNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveBattleStyleName = typeof MoveBattleStyleNameSchema.infer

export const MoveBattleStyleDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(MoveBattleStyleNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type MoveBattleStyleDetail = typeof MoveBattleStyleDetailSchema.infer

export const MoveBattleStyleSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveBattleStyleSummary = typeof MoveBattleStyleSummarySchema.infer

export const MoveEffectEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  short_effect: type('string')
    .narrow((data, ctx) => [...data].length <= 300 || ctx.mustBe('at most 300 characters'))
    .describe('The localized effect text in brief.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type MoveEffectEffectText = typeof MoveEffectEffectTextSchema.infer

export const MoveChangeSchema = type({
  'accuracy?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The percent value of how likely this move is to be successful.',
  ),
  'power?': type('number.integer >= 0 & number.integer <= 250 | null').describe(
    'The base power before the listed version group, or null if power did not change.',
  ),
  'pp?': type('number.integer >= 0 & number.integer <= 40 | null').describe(
    'Power points. The number of times this move can be used.',
  ),
  effect_chance: type('number.integer | null').describe(
    'The percent value of how likely it is this moves effect will take effect.',
  ),
  effect_entries: type(MoveEffectEffectTextSchema)
    .array()
    .describe('The effect of this move listed in different languages.'),
  type: type(TypeSummarySchema).or('null').describe('The elemental type of this move.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which these move stat values were in effect.',
  ),
})

export type MoveChange = typeof MoveChangeSchema.infer

export const MoveComboUsageSchema = type({
  use_before: type(type(MoveSummarySchema).array())
    .or('null')
    .describe('A list of moves to use before this move.'),
  use_after: type(type(MoveSummarySchema).array())
    .or('null')
    .describe('A list of moves to use after this move.'),
})

export type MoveComboUsage = typeof MoveComboUsageSchema.infer

export const MoveCombosSchema = type({
  normal: MoveComboUsageSchema.describe(
    'A detail of moves this move can be used before or after, granting additional appeal points in contests.',
  ),
  super: MoveComboUsageSchema.describe(
    'A detail of moves this move can be used before or after, granting additional appeal points in super contests.',
  ),
})

export type MoveCombos = typeof MoveCombosSchema.infer

export const MoveDamageClassDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveDamageClassDescription = typeof MoveDamageClassDescriptionSchema.infer

export const MoveDamageClassNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveDamageClassName = typeof MoveDamageClassNameSchema.infer

export const MoveDamageClassDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  descriptions: type(MoveDamageClassDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
  moves: type(MoveSummarySchema)
    .array()
    .describe('A list of moves that fall into this damage class.'),
  names: type(MoveDamageClassNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type MoveDamageClassDetail = typeof MoveDamageClassDetailSchema.infer

export const MoveDamageClassSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveDamageClassSummary = typeof MoveDamageClassSummarySchema.infer

export const MoveEffectChangeEffectTextSchema = type({
  effect: type('string')
    .narrow((data, ctx) => [...data].length <= 6000 || ctx.mustBe('at most 6000 characters'))
    .describe('The localized effect text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this effect is in.'),
})

export type MoveEffectChangeEffectText = typeof MoveEffectChangeEffectTextSchema.infer

export const MoveEffectChangeSchema = type({
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which the previous effect of this ability originated.',
  ),
  effect_entries: type(MoveEffectChangeEffectTextSchema)
    .array()
    .describe('The previous effect of this ability listed in different languages.'),
})

export type MoveEffectChange = typeof MoveEffectChangeSchema.infer

export const MoveMetaAilmentSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveMetaAilmentSummary = typeof MoveMetaAilmentSummarySchema.infer

export const MoveMetaCategorySummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveMetaCategorySummary = typeof MoveMetaCategorySummarySchema.infer

export const MoveMetaSchema = type({
  ailment: MoveMetaAilmentSummarySchema.describe(
    'The status ailment this move inflicts on its target.',
  ),
  category: MoveMetaCategorySummarySchema.describe(
    'The category of move this move falls under, e.g. damage or ailment.',
  ),
  'min_hits?': type('number.integer >= 2 & number.integer <= 6 | null').describe(
    'The minimum number of times this move hits. Null if it always only hits once.',
  ),
  'max_hits?': type('number.integer >= 2 & number.integer <= 10 | null').describe(
    'The maximum number of times this move hits. Null if it always only hits once.',
  ),
  'min_turns?': type('number.integer >= 2 & number.integer <= 15 | null').describe(
    'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
  ),
  'max_turns?': type('number.integer >= 2 & number.integer <= 15 | null').describe(
    'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
  ),
  'drain?': type('number.integer >= -100 & number.integer <= 100 | null').describe(
    'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
  ),
  'healing?': type('number.integer >= -100 & number.integer <= 100 | null').describe(
    "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
  ),
  'crit_rate?': type('number.integer >= 0 & number.integer <= 8 | null').describe(
    'Critical hit rate bonus.',
  ),
  'ailment_chance?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The likelihood this attack will cause an ailment.',
  ),
  'flinch_chance?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The likelihood this attack will cause the target Pokémon to flinch.',
  ),
  'stat_chance?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The likelihood this attack will cause a stat change in the target Pokémon.',
  ),
})

export type MoveMeta = typeof MoveMetaSchema.infer

export const MoveNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveName = typeof MoveNameSchema.infer

export const MoveMetaStatChangeSchema = type({
  change: type('number.integer >= -6 & number.integer <= 6').describe('The amount of change.'),
  stat: StatSummarySchema.describe('The stat being affected.'),
})

export type MoveMetaStatChange = typeof MoveMetaStatChangeSchema.infer

export const SuperContestEffectSummarySchema = type({
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type SuperContestEffectSummary = typeof SuperContestEffectSummarySchema.infer

export const MoveTargetSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveTargetSummary = typeof MoveTargetSummarySchema.infer

export const MoveFlavorTextSchema = type({
  flavor_text: type('string').describe(
    'The localized flavor text for an api resource in a specific language.',
  ),
  language: LanguageSummarySchema.describe('The language this name is in.'),
  version_group: VersionGroupSummarySchema.describe(
    'The version group that uses this flavor text.',
  ),
})

export type MoveFlavorText = typeof MoveFlavorTextSchema.infer

export const MoveDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'accuracy?': type('number.integer >= 0 & number.integer <= 100 | null').describe(
    'The percent value of how likely this move is to be successful.',
  ),
  effect_chance: type('number.integer | null').describe(
    'The percent value of how likely it is this moves effect will happen.',
  ),
  'pp?': type('number.integer >= 0 & number.integer <= 40 | null').describe(
    'Power points. The number of times this move can be used.',
  ),
  'priority?': type('number.integer >= -8 & number.integer <= 8 | null').describe(
    'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
  ),
  'power?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The base power of this move, or null if it has no fixed base power.',
  ),
  contest_combos: type(MoveCombosSchema)
    .or('null')
    .describe('A detail of normal and super contest combos that require this move.'),
  contest_type: type(ContestTypeSummarySchema)
    .or('null')
    .describe('The type of appeal this move gives a Pokémon when used in a contest.'),
  contest_effect: type(ContestEffectSummarySchema)
    .or('null')
    .describe('The effect the move has when used in a contest.'),
  damage_class: MoveDamageClassSummarySchema.describe(
    'The type of damage the move inflicts on the target, e.g. physical.',
  ),
  effect_entries: type(MoveEffectEffectTextSchema)
    .array()
    .describe('The effect of this move listed in different languages.'),
  effect_changes: type(MoveEffectChangeSchema)
    .array()
    .describe('The list of previous effects this move has had across version groups of the games.'),
  generation: GenerationSummarySchema.describe('The generation in which this move was introduced.'),
  meta: type(MoveMetaSchema).or('null').describe('Metadata about this move'),
  names: type(MoveNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  past_values: type(MoveChangeSchema)
    .array()
    .describe('A list of move resource value changes across version groups of the game.'),
  stat_changes: type(MoveMetaStatChangeSchema)
    .array()
    .describe('A list of stats this moves effects and how much it effects them.'),
  super_contest_effect: type(SuperContestEffectSummarySchema)
    .or('null')
    .describe('The effect the move has when used in a super contest.'),
  target: MoveTargetSummarySchema.describe(
    'The type of target that will receive the effects of the attack.',
  ),
  type: TypeSummarySchema.describe('The elemental type of this move.'),
  machines: type(ItemMachineSchema)
    .array()
    .describe('A list of the machines that teach this move.'),
  flavor_text_entries: type(MoveFlavorTextSchema)
    .array()
    .describe('The flavor text of this move listed in different languages.'),
  learned_by_pokemon: type(PokemonSummarySchema)
    .array()
    .describe('List of Pokemon that can learn the move'),
})

export type MoveDetail = typeof MoveDetailSchema.infer

export const MoveLearnMethodDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveLearnMethodDescription = typeof MoveLearnMethodDescriptionSchema.infer

export const MoveLearnMethodNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveLearnMethodName = typeof MoveLearnMethodNameSchema.infer

export const MoveLearnMethodDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(MoveLearnMethodNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  descriptions: type(MoveLearnMethodDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
  version_groups: type(VersionGroupSummarySchema)
    .array()
    .describe('A list of version groups where moves can be learned through this method.'),
})

export type MoveLearnMethodDetail = typeof MoveLearnMethodDetailSchema.infer

export const MoveLearnMethodSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type MoveLearnMethodSummary = typeof MoveLearnMethodSummarySchema.infer

export const MoveMetaAilmentNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveMetaAilmentName = typeof MoveMetaAilmentNameSchema.infer

export const MoveMetaAilmentDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  moves: type(MoveSummarySchema).array().describe('A list of moves that cause this ailment.'),
  names: type(MoveMetaAilmentNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type MoveMetaAilmentDetail = typeof MoveMetaAilmentDetailSchema.infer

export const MoveMetaCategoryDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveMetaCategoryDescription = typeof MoveMetaCategoryDescriptionSchema.infer

export const MoveMetaCategoryDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  descriptions: type(MoveMetaCategoryDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
  moves: type(MoveSummarySchema).array().describe('A list of moves that fall into this category.'),
})

export type MoveMetaCategoryDetail = typeof MoveMetaCategoryDetailSchema.infer

export const MoveStatChangeSchema = type({
  change: type('number.integer >= -6 & number.integer <= 6').describe(
    'The maximum amount of change to the referenced stat.',
  ),
  move: MoveSummarySchema.describe('The move causing the change.'),
})

export type MoveStatChange = typeof MoveStatChangeSchema.infer

export const MoveTargetDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveTargetDescription = typeof MoveTargetDescriptionSchema.infer

export const MoveTargetNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type MoveTargetName = typeof MoveTargetNameSchema.infer

export const MoveTargetDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  descriptions: type(MoveTargetDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
  moves: type(MoveSummarySchema)
    .array()
    .describe('A list of moves that that are directed at this target.'),
  names: type(MoveTargetNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type MoveTargetDetail = typeof MoveTargetDetailSchema.infer

export const NatureBattleStylePreferenceSchema = type({
  low_hp_preference: type('number.integer >= 0 & number.integer <= 100').describe(
    'Chance of using the move, in percent, if HP is under one half.',
  ),
  high_hp_preference: type('number.integer >= 0 & number.integer <= 100').describe(
    'Chance of using the move, in percent, if HP is over one half.',
  ),
  move_battle_style: MoveBattleStyleSummarySchema.describe('The move battle style.'),
})

export type NatureBattleStylePreference = typeof NatureBattleStylePreferenceSchema.infer

export const PokeathlonStatSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokeathlonStatSummary = typeof PokeathlonStatSummarySchema.infer

export const NaturePokeathlonStatSchema = type({
  max_change: type('number.integer >= -2 & number.integer <= 2').describe('The amount of change.'),
  pokeathlon_stat: PokeathlonStatSummarySchema.describe('The stat being affected.'),
})

export type NaturePokeathlonStat = typeof NaturePokeathlonStatSchema.infer

export const NatureNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type NatureName = typeof NatureNameSchema.infer

export const NatureDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  decreased_stat: type(StatSummarySchema)
    .or('null')
    .describe('The stat decreased by 10% in Pokémon with this nature.'),
  increased_stat: type(StatSummarySchema)
    .or('null')
    .describe('The stat increased by 10% in Pokémon with this nature.'),
  likes_flavor: type(BerryFlavorSummarySchema)
    .or('null')
    .describe('The flavor liked by Pokémon with this nature.'),
  hates_flavor: type(BerryFlavorSummarySchema)
    .or('null')
    .describe('The flavor hated by Pokémon with this nature.'),
  pokeathlon_stat_changes: type(NaturePokeathlonStatSchema)
    .array()
    .describe('A list of Pokéathlon stats this nature effects and how much it effects them.'),
  move_battle_style_preferences: type(NatureBattleStylePreferenceSchema)
    .array()
    .describe(
      'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
    ),
  names: type(NatureNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type NatureDetail = typeof NatureDetailSchema.infer

export const PaginatedAbilitySummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(AbilitySummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedAbilitySummaryList = typeof PaginatedAbilitySummaryListSchema.infer

export const PaginatedBerryFirmnessSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(BerryFirmnessSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedBerryFirmnessSummaryList = typeof PaginatedBerryFirmnessSummaryListSchema.infer

export const PaginatedBerryFlavorSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(BerryFlavorSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedBerryFlavorSummaryList = typeof PaginatedBerryFlavorSummaryListSchema.infer

export const PaginatedBerrySummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(BerrySummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedBerrySummaryList = typeof PaginatedBerrySummaryListSchema.infer

export const PaginatedCharacteristicSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(CharacteristicSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedCharacteristicSummaryList =
  typeof PaginatedCharacteristicSummaryListSchema.infer

export const PaginatedContestEffectSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ContestEffectSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedContestEffectSummaryList = typeof PaginatedContestEffectSummaryListSchema.infer

export const PaginatedContestTypeSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ContestTypeSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedContestTypeSummaryList = typeof PaginatedContestTypeSummaryListSchema.infer

export const PaginatedCurrencySummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(CurrencySummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedCurrencySummaryList = typeof PaginatedCurrencySummaryListSchema.infer

export const PaginatedEggGroupSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EggGroupSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedEggGroupSummaryList = typeof PaginatedEggGroupSummaryListSchema.infer

export const PaginatedEncounterConditionSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EncounterConditionSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEncounterConditionSummaryList =
  typeof PaginatedEncounterConditionSummaryListSchema.infer

export const PaginatedEncounterConditionValueSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EncounterConditionValueSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEncounterConditionValueSummaryList =
  typeof PaginatedEncounterConditionValueSummaryListSchema.infer

export const PaginatedEncounterMethodSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EncounterMethodSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEncounterMethodSummaryList =
  typeof PaginatedEncounterMethodSummaryListSchema.infer

export const PaginatedEvolutionChainSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EvolutionChainSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEvolutionChainSummaryList =
  typeof PaginatedEvolutionChainSummaryListSchema.infer

export const PaginatedEvolutionTriggerSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EvolutionTriggerSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEvolutionTriggerSummaryList =
  typeof PaginatedEvolutionTriggerSummaryListSchema.infer

export const PaginatedEvolutionVariableSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(EvolutionVariableSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedEvolutionVariableSummaryList =
  typeof PaginatedEvolutionVariableSummaryListSchema.infer

export const PaginatedGenderSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(GenderSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedGenderSummaryList = typeof PaginatedGenderSummaryListSchema.infer

export const PaginatedGenerationSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(GenerationSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedGenerationSummaryList = typeof PaginatedGenerationSummaryListSchema.infer

export const PaginatedGrowthRateSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(GrowthRateSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedGrowthRateSummaryList = typeof PaginatedGrowthRateSummaryListSchema.infer

export const PaginatedItemAttributeSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ItemAttributeSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedItemAttributeSummaryList = typeof PaginatedItemAttributeSummaryListSchema.infer

export const PaginatedItemCategorySummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ItemCategorySummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedItemCategorySummaryList = typeof PaginatedItemCategorySummaryListSchema.infer

export const PaginatedItemFlingEffectSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ItemFlingEffectSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedItemFlingEffectSummaryList =
  typeof PaginatedItemFlingEffectSummaryListSchema.infer

export const PaginatedItemPocketSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ItemPocketSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedItemPocketSummaryList = typeof PaginatedItemPocketSummaryListSchema.infer

export const PaginatedItemSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(ItemSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedItemSummaryList = typeof PaginatedItemSummaryListSchema.infer

export const PaginatedLanguageSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(LanguageSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedLanguageSummaryList = typeof PaginatedLanguageSummaryListSchema.infer

export const PaginatedLocationAreaSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(LocationAreaSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedLocationAreaSummaryList = typeof PaginatedLocationAreaSummaryListSchema.infer

export const PaginatedLocationSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(LocationSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedLocationSummaryList = typeof PaginatedLocationSummaryListSchema.infer

export const PaginatedMachineSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MachineSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedMachineSummaryList = typeof PaginatedMachineSummaryListSchema.infer

export const PaginatedMoveBattleStyleSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveBattleStyleSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedMoveBattleStyleSummaryList =
  typeof PaginatedMoveBattleStyleSummaryListSchema.infer

export const PaginatedMoveDamageClassSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveDamageClassSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedMoveDamageClassSummaryList =
  typeof PaginatedMoveDamageClassSummaryListSchema.infer

export const PaginatedMoveLearnMethodSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveLearnMethodSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedMoveLearnMethodSummaryList =
  typeof PaginatedMoveLearnMethodSummaryListSchema.infer

export const PaginatedMoveMetaAilmentSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveMetaAilmentSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedMoveMetaAilmentSummaryList =
  typeof PaginatedMoveMetaAilmentSummaryListSchema.infer

export const PaginatedMoveMetaCategorySummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveMetaCategorySummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedMoveMetaCategorySummaryList =
  typeof PaginatedMoveMetaCategorySummaryListSchema.infer

export const PaginatedMoveSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedMoveSummaryList = typeof PaginatedMoveSummaryListSchema.infer

export const PaginatedMoveTargetSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(MoveTargetSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedMoveTargetSummaryList = typeof PaginatedMoveTargetSummaryListSchema.infer

export const PaginatedNatureSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(NatureSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedNatureSummaryList = typeof PaginatedNatureSummaryListSchema.infer

export const PalParkAreaSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PalParkAreaSummary = typeof PalParkAreaSummarySchema.infer

export const PaginatedPalParkAreaSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PalParkAreaSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedPalParkAreaSummaryList = typeof PaginatedPalParkAreaSummaryListSchema.infer

export const PaginatedPokeathlonStatSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokeathlonStatSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedPokeathlonStatSummaryList =
  typeof PaginatedPokeathlonStatSummaryListSchema.infer

export const PokedexSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokedexSummary = typeof PokedexSummarySchema.infer

export const PaginatedPokedexSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokedexSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedPokedexSummaryList = typeof PaginatedPokedexSummaryListSchema.infer

export const PokemonColorSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonColorSummary = typeof PokemonColorSummarySchema.infer

export const PaginatedPokemonColorSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonColorSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedPokemonColorSummaryList = typeof PaginatedPokemonColorSummaryListSchema.infer

export const PaginatedPokemonFormSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonFormSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedPokemonFormSummaryList = typeof PaginatedPokemonFormSummaryListSchema.infer

export const PokemonHabitatSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonHabitatSummary = typeof PokemonHabitatSummarySchema.infer

export const PaginatedPokemonHabitatSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonHabitatSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedPokemonHabitatSummaryList =
  typeof PaginatedPokemonHabitatSummaryListSchema.infer

export const PokemonShapeSummarySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name of the referenced resource.'),
  url: type('string.url').describe('The URL of the referenced resource.'),
})

export type PokemonShapeSummary = typeof PokemonShapeSummarySchema.infer

export const PaginatedPokemonShapeSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonShapeSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedPokemonShapeSummaryList = typeof PaginatedPokemonShapeSummaryListSchema.infer

export const PaginatedPokemonSpeciesSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedPokemonSpeciesSummaryList =
  typeof PaginatedPokemonSpeciesSummaryListSchema.infer

export const PaginatedPokemonSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(PokemonSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedPokemonSummaryList = typeof PaginatedPokemonSummaryListSchema.infer

export const PaginatedRegionSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(RegionSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedRegionSummaryList = typeof PaginatedRegionSummaryListSchema.infer

export const PaginatedStatSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(StatSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedStatSummaryList = typeof PaginatedStatSummaryListSchema.infer

export const PaginatedSuperContestEffectSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(SuperContestEffectSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedSuperContestEffectSummaryList =
  typeof PaginatedSuperContestEffectSummaryListSchema.infer

export const PaginatedTypeSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(TypeSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedTypeSummaryList = typeof PaginatedTypeSummaryListSchema.infer

export const PaginatedVersionGroupSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(VersionGroupSummarySchema)
    .array()
    .describe('A list of API resources on this page.'),
})

export type PaginatedVersionGroupSummaryList = typeof PaginatedVersionGroupSummaryListSchema.infer

export const PaginatedVersionSummaryListSchema = type({
  count: type('number.integer').describe('The total number of resources available from this API.'),
  'next?': type('string.url | null').describe(
    'The URL for the next page in the list, or null if there is no next page.',
  ),
  'previous?': type('string.url | null').describe(
    'The URL for the previous page in the list, or null if there is no previous page.',
  ),
  results: type(VersionSummarySchema).array().describe('A list of API resources on this page.'),
})

export type PaginatedVersionSummaryList = typeof PaginatedVersionSummaryListSchema.infer

export const PalParkAreaNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PalParkAreaName = typeof PalParkAreaNameSchema.infer

export const PalParkEncounterSchema = type({
  'base_score?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The base score given to the player when this Pokémon is caught during a pal park run.',
  ),
  rate: type('number.integer >= 0 & number.integer <= 32767').describe(
    'The base rate for encountering this Pokémon in this pal park area.',
  ),
  pokemon_species: PokemonSpeciesSummarySchema.describe('The Pokémon species being encountered.'),
})

export type PalParkEncounter = typeof PalParkEncounterSchema.infer

export const PalParkAreaDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(PalParkAreaNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_encounters: type(PalParkEncounterSchema)
    .array()
    .describe('A list of Pokémon encountered in thi pal park area along with details.'),
})

export type PalParkAreaDetail = typeof PalParkAreaDetailSchema.infer

export const PokeapiMetaResponseSchema = type({
  deploy_date: type('string | null').describe('The deployment time as a Unix timestamp string.'),
  hash: type('string | null').describe('The source commit hash used for this deployment.'),
  tag: type('string | null').describe('The deployment tag, or null if the deployment has no tag.'),
})

export type PokeapiMetaResponse = typeof PokeapiMetaResponseSchema.infer

export const PokeathlonStatAffectingNatureSchema = type({
  max_change: type('number.integer >= -2 & number.integer <= 2').describe(
    'The maximum amount of change to the referenced Pokéathlon stat.',
  ),
  nature: NatureSummarySchema.describe('The nature causing the change.'),
})

export type PokeathlonStatAffectingNature = typeof PokeathlonStatAffectingNatureSchema.infer

export const PokeathlonStatAffectingNaturesSchema = type({
  increase: type(PokeathlonStatAffectingNatureSchema)
    .array()
    .describe('A list of natures and how they change the referenced Pokéathlon stat.'),
  decrease: type(PokeathlonStatAffectingNatureSchema)
    .array()
    .describe('A list of natures and how they change the referenced Pokéathlon stat.'),
})

export type PokeathlonStatAffectingNatures = typeof PokeathlonStatAffectingNaturesSchema.infer

export const PokeathlonStatNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokeathlonStatName = typeof PokeathlonStatNameSchema.infer

export const PokeathlonStatDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  affecting_natures: PokeathlonStatAffectingNaturesSchema.describe(
    'A detail of natures which affect this Pokéathlon stat positively or negatively.',
  ),
  names: type(PokeathlonStatNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type PokeathlonStatDetail = typeof PokeathlonStatDetailSchema.infer

export const PokedexDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokedexDescription = typeof PokedexDescriptionSchema.infer

export const PokedexNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokedexName = typeof PokedexNameSchema.infer

export const PokemonDexNumberSchema = type({
  entry_number: type('number.integer').describe(
    'The index of this Pokémon species entry within the Pokédex.',
  ),
  pokemon_species: PokemonSpeciesSummarySchema.describe('The Pokémon species being encountered.'),
})

export type PokemonDexNumber = typeof PokemonDexNumberSchema.infer

export const PokedexDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'is_main_series?': type('boolean').describe(
    'Whether or not this Pokédex originated in the main series of the video games.',
  ),
  descriptions: type(PokedexDescriptionSchema)
    .array()
    .describe('The description of this resource listed in different languages.'),
  names: type(PokedexNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_entries: type(PokemonDexNumberSchema)
    .array()
    .describe('A list of Pokémon catalogued in this Pokédex and their indexes.'),
  region: type(RegionSummarySchema)
    .or('null')
    .describe('The region this Pokédex catalogues Pokémon for.'),
  version_groups: type(VersionGroupSummarySchema)
    .array()
    .describe('A list of version groups this Pokédex is relevant to.'),
})

export type PokedexDetail = typeof PokedexDetailSchema.infer

export const PokemonAbilitySchema = type({
  'is_hidden?': type('boolean').describe('Whether or not this is a hidden ability.'),
  slot: type('number.integer >= 1 & number.integer <= 3').describe(
    'The slot this ability occupies in this Pokémon species.',
  ),
  ability: AbilitySummarySchema.describe('The ability the Pokémon may have.'),
})

export type PokemonAbility = typeof PokemonAbilitySchema.infer

export const PokemonAbilityPastSchema = type({
  'is_hidden?': type('boolean').describe('Whether or not this is a hidden ability.'),
  slot: type('number.integer >= 1 & number.integer <= 3').describe(
    'The slot this ability occupies in this Pokémon species.',
  ),
  ability: type(AbilitySummarySchema).or('null').describe('The ability the Pokémon may have.'),
})

export type PokemonAbilityPast = typeof PokemonAbilityPastSchema.infer

export const PokemonColorNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonColorName = typeof PokemonColorNameSchema.infer

export const PokemonColorDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(PokemonColorNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of the Pokémon species that have this color.'),
})

export type PokemonColorDetail = typeof PokemonColorDetailSchema.infer

export const PokemonCriesSchema = type({
  latest: type('string | null').describe("The latest depiction of this Pokémon's cry."),
  legacy: type('string | null').describe("The legacy depiction of this Pokémon's cry."),
})

export type PokemonCries = typeof PokemonCriesSchema.infer

export const PokemonPastAbilitySchema = type({
  abilities: type(PokemonAbilityPastSchema)
    .array()
    .describe(
      'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
    ),
  generation: GenerationSummarySchema.describe(
    'The last generation in which the referenced pokémon had the listed abilities.',
  ),
})

export type PokemonPastAbility = typeof PokemonPastAbilitySchema.infer

export const PokemonGameIndexSchema = type({
  game_index: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The internal id of an API resource within game data.',
  ),
  version: VersionSummarySchema.describe('The version relevent to this game index.'),
})

export type PokemonGameIndex = typeof PokemonGameIndexSchema.infer

export const PokemonHeldItemSummarySchema = type({
  item: ItemSummarySchema.describe('The item the referenced Pokémon holds.'),
  version_details: type(PokemonHeldItemVersionSchema)
    .array()
    .describe('The details of the different versions in which the item is held.'),
})

export type PokemonHeldItemSummary = typeof PokemonHeldItemSummarySchema.infer

export const PokemonMoveVersionGroupSchema = type({
  level_learned_at: type('number.integer').describe('The minimum level to learn the move.'),
  move_learn_method: MoveLearnMethodSummarySchema.describe(
    'The method by which the move is learned.',
  ),
  version_group: VersionGroupSummarySchema.describe(
    'The version group in which the move is learned.',
  ),
  'order?': type('number.integer | null').describe(
    'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
  ),
  'enhancement_level?': type('number.integer | null').describe(
    'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
  ),
})

export type PokemonMoveVersionGroup = typeof PokemonMoveVersionGroupSchema.infer

export const PokemonMoveSchema = type({
  move: MoveSummarySchema.describe('The move the Pokémon can learn.'),
  version_group_details: type(PokemonMoveVersionGroupSchema)
    .array()
    .describe('The details of the version in which the Pokémon can learn the move.'),
})

export type PokemonMove = typeof PokemonMoveSchema.infer

export const PokemonSpritesOtherDreamWorldSchema = type({
  front_default: type('string | null').describe(
    'The URL of the default Pokémon Dream World front image, or null if unavailable.',
  ),
  front_female: type('string | null').describe(
    'The URL of the female Pokémon Dream World front image, or null if unavailable.',
  ),
})

export type PokemonSpritesOtherDreamWorld = typeof PokemonSpritesOtherDreamWorldSchema.infer

export const PokemonSpritesOtherHomeSchema = type({
  front_default: type('string | null').describe(
    'The URL of the default Pokémon HOME front image, or null if unavailable.',
  ),
  front_female: type('string | null').describe(
    'The URL of the female Pokémon HOME front image, or null if unavailable.',
  ),
  front_shiny: type('string | null').describe(
    'The URL of the shiny Pokémon HOME front image, or null if unavailable.',
  ),
  front_shiny_female: type('string | null').describe(
    'The URL of the shiny female Pokémon HOME front image, or null if unavailable.',
  ),
})

export type PokemonSpritesOtherHome = typeof PokemonSpritesOtherHomeSchema.infer

export const PokemonSpritesOtherShowdownSchema = type({
  front_default: type('string | null').describe(
    'The URL of the default Pokémon Showdown front image, or null if unavailable.',
  ),
  front_female: type('string | null').describe(
    'The URL of the female Pokémon Showdown front image, or null if unavailable.',
  ),
  front_shiny: type('string | null').describe(
    'The URL of the shiny Pokémon Showdown front image, or null if unavailable.',
  ),
  front_shiny_female: type('string | null').describe(
    'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
  ),
  back_default: type('string | null').describe(
    'The URL of the default Pokémon Showdown back image, or null if unavailable.',
  ),
  back_female: type('string | null').describe(
    'The URL of the female Pokémon Showdown back image, or null if unavailable.',
  ),
  back_shiny: type('string | null').describe(
    'The URL of the shiny Pokémon Showdown back image, or null if unavailable.',
  ),
  back_shiny_female: type('string | null').describe(
    'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
  ),
})

export type PokemonSpritesOtherShowdown = typeof PokemonSpritesOtherShowdownSchema.infer

export const PokemonSpritesOtherOfficialArtworkSchema = type({
  front_default: type('string | null').describe(
    'The URL of the default front official artwork, or null if unavailable.',
  ),
  front_shiny: type('string | null').describe(
    'The URL of the shiny front official artwork, or null if unavailable.',
  ),
  'versions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'Additional official artwork grouped by version. Available keys vary by resource.',
  ),
})

export type PokemonSpritesOtherOfficialArtwork =
  typeof PokemonSpritesOtherOfficialArtworkSchema.infer

export const PokemonSpritesOtherSchema = type({
  'dream_world?': PokemonSpritesOtherDreamWorldSchema.describe('Pokémon Dream World artwork URLs.'),
  'home?': PokemonSpritesOtherHomeSchema.describe('Pokémon HOME sprite URLs.'),
  'showdown?': PokemonSpritesOtherShowdownSchema.describe('Pokémon Showdown sprite URLs.'),
  'official-artwork?': PokemonSpritesOtherOfficialArtworkSchema.describe(
    'Official Pokémon artwork URLs, including shiny artwork and version-specific variants.',
  ),
})

export type PokemonSpritesOther = typeof PokemonSpritesOtherSchema.infer

export const PokemonSpritesSchema = type({
  front_default: type('string | null').describe(
    'The default depiction of this Pokémon from the front in battle.',
  ),
  front_shiny: type('string | null').describe(
    'The shiny depiction of this Pokémon from the front in battle.',
  ),
  front_female: type('string | null').describe(
    'The female depiction of this Pokémon from the front in battle.',
  ),
  front_shiny_female: type('string | null').describe(
    'The shiny female depiction of this Pokémon from the front in battle.',
  ),
  back_default: type('string | null').describe(
    'The default depiction of this Pokémon from the back in battle.',
  ),
  back_shiny: type('string | null').describe(
    'The shiny depiction of this Pokémon from the back in battle.',
  ),
  back_female: type('string | null').describe(
    'The female depiction of this Pokémon from the back in battle.',
  ),
  back_shiny_female: type('string | null').describe(
    'The shiny female depiction of this Pokémon from the back in battle.',
  ),
  'other?': PokemonSpritesOtherSchema.describe(
    'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
  ),
  'versions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'Sprites grouped by generation and game. Available keys vary by resource.',
  ),
})

export type PokemonSprites = typeof PokemonSpritesSchema.infer

export const PokemonStatSchema = type({
  base_stat: type('number.integer >= 1 & number.integer <= 255').describe(
    'The base value of the stat.',
  ),
  effort: type('number.integer >= 0 & number.integer <= 255').describe(
    'The effort points (EV) the Pokémon has in the stat.',
  ),
  stat: StatSummarySchema.describe('The stat the Pokémon has.'),
})

export type PokemonStat = typeof PokemonStatSchema.infer

export const PokemonPastStatSchema = type({
  generation: GenerationSummarySchema.describe(
    'The last generation in which the referenced pokémon had the listed stats.',
  ),
  stats: type(PokemonStatSchema)
    .array()
    .describe('The stat the Pokémon had up to and including the listed generation.'),
})

export type PokemonPastStat = typeof PokemonPastStatSchema.infer

export const PokemonTypeSchema = type({
  slot: type('number.integer >= 1 & number.integer <= 2').describe(
    "The order the Pokémon's types are listed in.",
  ),
  type: TypeSummarySchema.describe('The type the referenced Pokémon has.'),
})

export type PokemonType = typeof PokemonTypeSchema.infer

export const PokemonPastTypeSchema = type({
  generation: GenerationSummarySchema.describe(
    'The last generation in which the referenced pokémon had the listed types.',
  ),
  types: type(PokemonTypeSchema)
    .array()
    .describe('The types the referenced pokémon had up to and including the listed generation.'),
})

export type PokemonPastType = typeof PokemonPastTypeSchema.infer

export const PokemonDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'base_experience?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The base experience gained for defeating this Pokémon.',
  ),
  'height?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The height of this Pokémon in decimetres.',
  ),
  'is_default?': type('boolean').describe(
    'Set for exactly one Pokémon used as the default for each species.',
  ),
  'order?': type('number.integer >= -1 & number.integer <= 32767 | null').describe(
    'Order for sorting. Almost national order, except families are grouped together.',
  ),
  'weight?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The weight of this Pokémon in hectograms.',
  ),
  abilities: type(PokemonAbilitySchema)
    .array()
    .describe('A list of abilities this Pokémon could potentially have.'),
  past_abilities: type(PokemonPastAbilitySchema)
    .array()
    .describe('A list of details showing abilities this pokémon had in previous generations'),
  forms: type(PokemonFormSummarySchema)
    .array()
    .describe('A list of forms this Pokémon can take on.'),
  game_indices: type(PokemonGameIndexSchema)
    .array()
    .describe('A list of game indices relevent to Pokémon item by generation.'),
  held_items: type(PokemonHeldItemSummarySchema)
    .array()
    .describe('A list of items this Pokémon may be holding when encountered.'),
  location_area_encounters: type('string').describe(
    'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
  ),
  moves: type(PokemonMoveSchema)
    .array()
    .describe(
      'A list of moves along with learn methods and level details pertaining to specific version groups.',
    ),
  species: PokemonSpeciesSummarySchema.describe('The species this Pokémon belongs to.'),
  sprites: PokemonSpritesSchema.describe(
    "A set of sprites used to depict this Pokémon in the game. A visual representation of the various sprites can be found at <a href='https://github.com/PokeAPI/sprites#sprites'>PokeAPI/sprites</a>",
  ),
  cries: PokemonCriesSchema.describe(
    "A set of cries used to depict this Pokémon in the game. A visual representation of the various cries can be found at <a href='https://github.com/PokeAPI/cries#cries'>PokeAPI/cries</a>",
  ),
  stats: type(PokemonStatSchema).array().describe('A list of base stat values for this Pokémon.'),
  past_stats: type(PokemonPastStatSchema)
    .array()
    .describe('A list of details showing stats this pokémon had in previous generations'),
  types: type(PokemonTypeSchema)
    .array()
    .describe('A list of details showing types this Pokémon has.'),
  past_types: type(PokemonPastTypeSchema)
    .array()
    .describe('A list of details showing types this pokémon had in previous generations'),
})

export type PokemonDetail = typeof PokemonDetailSchema.infer

export const PokemonDexEntrySchema = type({
  entry_number: type('number.integer').describe('The index number within the Pokédex.'),
  pokedex: PokedexSummarySchema.describe(
    'The Pokédex the referenced Pokémon species can be found in.',
  ),
})

export type PokemonDexEntry = typeof PokemonDexEntrySchema.infer

export const PokemonEncounterDetailResponseSchema = type({
  chance: type('number.integer').describe('Percent chance that this encounter will occur.'),
  condition_values: type(EncounterConditionValueSummarySchema)
    .array()
    .describe('A list of condition values that must be in effect for this encounter to occur.'),
  max_level: type('number.integer').describe(
    'The highest level the Pokémon could be encountered at.',
  ),
  method: EncounterMethodSummarySchema.describe('The method by which this encounter happens.'),
  min_level: type('number.integer').describe(
    'The lowest level the Pokémon could be encountered at.',
  ),
})

export type PokemonEncounterDetailResponse = typeof PokemonEncounterDetailResponseSchema.infer

export const PokemonEncounterVersionDetailResponseSchema = type({
  version: VersionSummarySchema.describe('The game version this encounter happens in.'),
  max_chance: type('number.integer').describe('The total percentage of all encounter potential.'),
  encounter_details: type(PokemonEncounterDetailResponseSchema)
    .array()
    .describe('A list of encounters and their specifics.'),
})

export type PokemonEncounterVersionDetailResponse =
  typeof PokemonEncounterVersionDetailResponseSchema.infer

export const PokemonEncounterResponseSchema = type({
  location_area: LocationAreaSummarySchema.describe(
    'The location area the referenced Pokémon can be encountered in.',
  ),
  version_details: type(PokemonEncounterVersionDetailResponseSchema)
    .array()
    .describe('A list of versions and encounters with the referenced Pokémon that might happen.'),
})

export type PokemonEncounterResponse = typeof PokemonEncounterResponseSchema.infer

export const PokemonFormSpritesSchema = type({
  front_default: type('string | null').describe(
    'The default depiction of this Pokémon from the front in battle.',
  ),
  front_shiny: type('string | null').describe(
    'The shiny depiction of this Pokémon from the front in battle.',
  ),
  front_female: type('string | null').describe(
    'The female depiction of this Pokémon from the front in battle.',
  ),
  front_shiny_female: type('string | null').describe(
    'The shiny female depiction of this Pokémon from the front in battle.',
  ),
  back_default: type('string | null').describe(
    'The default depiction of this Pokémon from the back in battle.',
  ),
  back_shiny: type('string | null').describe(
    'The shiny depiction of this Pokémon from the back in battle.',
  ),
  back_female: type('string | null').describe(
    'The female depiction of this Pokémon from the back in battle.',
  ),
  back_shiny_female: type('string | null').describe(
    'The shiny female depiction of this Pokémon from the back in battle.',
  ),
  'other?': PokemonSpritesOtherSchema.describe(
    'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
  ),
  'versions?': type({ '[string]': type({ '[string]': 'unknown' }) }).describe(
    'Sprites grouped by generation and game. Available keys vary by resource.',
  ),
})

export type PokemonFormSprites = typeof PokemonFormSpritesSchema.infer

export const PokemonFormNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonFormName = typeof PokemonFormNameSchema.infer

export const PokemonFormTypeSchema = type({
  slot: type('number.integer >= 1 & number.integer <= 2').describe(
    "The order the Pokémon's types are listed in.",
  ),
  type: TypeSummarySchema.describe('The type the referenced Form has.'),
})

export type PokemonFormType = typeof PokemonFormTypeSchema.infer

export const PokemonFormTriggerConditionSchema = type({
  trigger: type('string').describe('The trigger for this form change.'),
  'name?': type('string').describe(
    'The name of the required item, ability, or move. Only present for a resource-based trigger.',
  ),
  'url?': type('string.url').describe(
    'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
  ),
  'base_form?': PokemonFormSummarySchema.describe(
    'The required base form. Only present when the trigger specifies one.',
  ),
})

export type PokemonFormTriggerCondition = typeof PokemonFormTriggerConditionSchema.infer

export const PokemonFormFlavorTextSchema = type({
  flavor_text: type('string').describe(
    "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  ),
  language: LanguageSummarySchema.describe('The language this name is in.'),
  version: VersionSummarySchema.describe('The game version this flavor text is extracted from.'),
})

export type PokemonFormFlavorText = typeof PokemonFormFlavorTextSchema.infer

export const PokemonFormDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'order?': type('number.integer >= -1 & number.integer <= 32767 | null').describe(
    'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
  ),
  'form_order?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    "The order in which forms should be sorted within a species' forms.",
  ),
  'is_default?': type('boolean').describe(
    'True for exactly one form used as the default for each Pokémon.',
  ),
  'is_battle_only?': type('boolean').describe(
    'Whether or not this form can only happen during battle.',
  ),
  'is_mega?': type('boolean').describe('Whether or not this form requires mega evolution.'),
  form_name: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The name of this form.'),
  pokemon: PokemonSummarySchema.describe('The Pokémon that can take on this form.'),
  sprites: PokemonFormSpritesSchema.describe(
    'A set of sprites used to depict this Pokémon form in the game.',
  ),
  version_group: VersionGroupSummarySchema.describe(
    'The version group this Pokémon form was introduced in.',
  ),
  form_names: type(PokemonFormNameSchema)
    .array()
    .describe(
      'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
    ),
  names: type(PokemonFormNameSchema)
    .array()
    .describe(
      'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
    ),
  types: type(PokemonFormTypeSchema)
    .array()
    .describe('A list of details showing types this Pokémon form has.'),
  trigger_conditions: type(PokemonFormTriggerConditionSchema)
    .array()
    .describe(
      'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
    ),
  flavor_text_entries: type(PokemonFormFlavorTextSchema)
    .array()
    .describe('The flavor text of this form listed in different languages and versions.'),
})

export type PokemonFormDetail = typeof PokemonFormDetailSchema.infer

export const PokemonHabitatNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonHabitatName = typeof PokemonHabitatNameSchema.infer

export const PokemonHabitatDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(PokemonHabitatNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of the Pokémon species that can be found in this habitat.'),
})

export type PokemonHabitatDetail = typeof PokemonHabitatDetailSchema.infer

export const PokemonShapeAwesomeNameSchema = type({
  awesome_name: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The localized "scientific" name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this "scientific" name is in.'),
})

export type PokemonShapeAwesomeName = typeof PokemonShapeAwesomeNameSchema.infer

export const PokemonShapeNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonShapeName = typeof PokemonShapeNameSchema.infer

export const PokemonShapeDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  awesome_names: type(PokemonShapeAwesomeNameSchema)
    .array()
    .describe('The "scientific" name of this Pokémon shape listed in different languages.'),
  names: type(PokemonShapeNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon_species: type(PokemonSpeciesSummarySchema)
    .array()
    .describe('A list of the Pokémon species that have this shape.'),
})

export type PokemonShapeDetail = typeof PokemonShapeDetailSchema.infer

export const PokemonSpeciesDescriptionSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'))
    .describe('The localized description for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonSpeciesDescription = typeof PokemonSpeciesDescriptionSchema.infer

export const PokemonSpeciesNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type PokemonSpeciesName = typeof PokemonSpeciesNameSchema.infer

export const PokemonSpeciesPalParkEncounterSchema = type({
  'base_score?': type('number.integer >= 0 & number.integer <= 32767 | null').describe(
    'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
  ),
  rate: type('number.integer >= 0 & number.integer <= 32767').describe(
    'The base rate for encountering the referenced Pokémon in this pal park area.',
  ),
  area: PalParkAreaSummarySchema.describe('The pal park area where this encounter happens.'),
})

export type PokemonSpeciesPalParkEncounter = typeof PokemonSpeciesPalParkEncounterSchema.infer

export const PokemonSpeciesFlavorTextSchema = type({
  flavor_text: type('string').describe(
    "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
  ),
  language: LanguageSummarySchema.describe('The language this name is in.'),
  version: VersionSummarySchema.describe('The game version this flavor text is extracted from.'),
})

export type PokemonSpeciesFlavorText = typeof PokemonSpeciesFlavorTextSchema.infer

export const PokemonSpeciesGenusSchema = type({
  genus: type('string')
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('The localized genus for the referenced Pokémon species'),
  language: LanguageSummarySchema.describe('The language this genus is in.'),
})

export type PokemonSpeciesGenus = typeof PokemonSpeciesGenusSchema.infer

export const PokemonSpeciesVarietySchema = type({
  is_default: type('boolean').describe('Whether this variety is the default variety.'),
  pokemon: PokemonSummarySchema.describe('The Pokémon variety.'),
})

export type PokemonSpeciesVariety = typeof PokemonSpeciesVarietySchema.infer

export const PokemonSpeciesDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'order?': type('number.integer >= -1 & number.integer <= 32767 | null').describe(
    'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
  ),
  'gender_rate?': type('number.integer >= -1 & number.integer <= 8 | null').describe(
    'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
  ),
  'capture_rate?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    'The base capture rate; up to 255. The higher the number, the easier the catch.',
  ),
  'base_happiness?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
  ),
  'is_baby?': type('boolean').describe('Whether or not this is a baby Pokémon.'),
  'is_legendary?': type('boolean').describe('Whether or not this is a legendary Pokémon.'),
  'is_mythical?': type('boolean').describe('Whether or not this is a mythical Pokémon.'),
  'hatch_counter?': type('number.integer >= 0 & number.integer <= 255 | null').describe(
    "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
  ),
  'has_gender_differences?': type('boolean').describe(
    'Whether or not this Pokémon has visual gender differences.',
  ),
  'forms_switchable?': type('boolean').describe(
    'Whether or not this Pokémon has multiple forms and can switch between them.',
  ),
  growth_rate: GrowthRateSummarySchema.describe(
    'The rate at which this Pokémon species gains levels.',
  ),
  pokedex_numbers: type(PokemonDexEntrySchema)
    .array()
    .describe('A list of Pokedexes and the indexes reserved within them for this Pokémon species.'),
  egg_groups: type(EggGroupSummarySchema)
    .array()
    .describe('A list of egg groups this Pokémon species is a member of.'),
  color: PokemonColorSummarySchema.describe('The color of this Pokémon for Pokédex search.'),
  shape: PokemonShapeSummarySchema.describe('The shape of this Pokémon for Pokédex search.'),
  evolves_from_species: type(PokemonSpeciesSummarySchema)
    .or('null')
    .describe('The Pokémon species that evolves into this Pokemon_species.'),
  evolution_chain: EvolutionChainSummarySchema.describe(
    'The evolution chain this Pokémon species is a member of.',
  ),
  habitat: type(PokemonHabitatSummarySchema)
    .or('null')
    .describe('The habitat this Pokémon species can be encountered in.'),
  generation: GenerationSummarySchema.describe(
    'The generation this Pokémon species was introduced in.',
  ),
  names: type(PokemonSpeciesNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pal_park_encounters: type(PokemonSpeciesPalParkEncounterSchema)
    .array()
    .describe('A list of encounters that can be had with this Pokémon species in pal park.'),
  form_descriptions: type(PokemonSpeciesDescriptionSchema)
    .array()
    .describe('Descriptions of different forms Pokémon take on within the Pokémon species.'),
  flavor_text_entries: type(PokemonSpeciesFlavorTextSchema)
    .array()
    .describe('A list of flavor text entries for this Pokémon species.'),
  genera: type(PokemonSpeciesGenusSchema)
    .array()
    .describe('The genus of this Pokémon species listed in multiple languages.'),
  varieties: type(PokemonSpeciesVarietySchema)
    .array()
    .describe('A list of the Pokémon that exist within this Pokémon species.'),
})

export type PokemonSpeciesDetail = typeof PokemonSpeciesDetailSchema.infer

export const RegionNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type RegionName = typeof RegionNameSchema.infer

export const RegionDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  locations: type(LocationSummarySchema)
    .array()
    .describe('A list of locations that can be found in this region.'),
  main_generation: type(GenerationSummarySchema)
    .or('null')
    .describe('The generation this region was introduced in.'),
  names: type(RegionNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokedexes: type(PokedexSummarySchema)
    .array()
    .describe('A list of pokédexes that catalogue Pokémon in this region.'),
  version_groups: type(VersionGroupSummarySchema)
    .array()
    .describe('A list of version groups where this region can be visited.'),
})

export type RegionDetail = typeof RegionDetailSchema.infer

export const StatAffectingMovesSchema = type({
  increase: type(MoveStatChangeSchema)
    .array()
    .describe('A list of moves and how they change the referenced stat.'),
  decrease: type(MoveStatChangeSchema)
    .array()
    .describe('A list of moves and how they change the referenced stat.'),
})

export type StatAffectingMoves = typeof StatAffectingMovesSchema.infer

export const StatAffectingNaturesSchema = type({
  increase: type(NatureSummarySchema)
    .array()
    .describe('A list of natures and how they change the referenced stat.'),
  decrease: type(NatureSummarySchema)
    .array()
    .describe('A list of nature sand how they change the referenced stat.'),
})

export type StatAffectingNatures = typeof StatAffectingNaturesSchema.infer

export const StatNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type StatName = typeof StatNameSchema.infer

export const StatDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  game_index: type('number.integer >= 0 & number.integer <= 32767').describe(
    'ID the games use for this stat.',
  ),
  'is_battle_only?': type('boolean').describe('Whether this stat only exists within a battle.'),
  affecting_moves: StatAffectingMovesSchema.describe(
    'A detail of moves which affect this stat positively or negatively.',
  ),
  affecting_natures: StatAffectingNaturesSchema.describe(
    'A detail of natures which affect this stat positively or negatively.',
  ),
  affecting_items: type(ItemSummarySchema)
    .array()
    .describe('Items that affect this stat, such as vitamins and battle items.'),
  characteristics: type(CharacteristicSummarySchema)
    .array()
    .describe(
      'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
    ),
  move_damage_class: type(MoveDamageClassSummarySchema)
    .or('null')
    .describe('The class of damage this stat is directly related to.'),
  names: type(StatNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
})

export type StatDetail = typeof StatDetailSchema.infer

export const SuperContestEffectFlavorTextSchema = type({
  flavor_text: type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('The localized flavor text for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type SuperContestEffectFlavorText = typeof SuperContestEffectFlavorTextSchema.infer

export const SuperContestEffectDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  appeal: type('number.integer >= 0 & number.integer <= 32767').describe(
    'The level of appeal this super contest effect has.',
  ),
  flavor_text_entries: type(SuperContestEffectFlavorTextSchema)
    .array()
    .describe('The flavor text of this super contest effect listed in different languages.'),
  moves: type(MoveSummarySchema)
    .array()
    .describe('A list of moves that have the effect when used in super contests.'),
})

export type SuperContestEffectDetail = typeof SuperContestEffectDetailSchema.infer

export const TypeRelationshipsSchema = type({
  no_damage_to: type(TypeSummarySchema)
    .array()
    .describe('A list of types this type has no effect on.'),
  half_damage_to: type(TypeSummarySchema)
    .array()
    .describe('A list of types this type is not very effect against.'),
  double_damage_to: type(TypeSummarySchema)
    .array()
    .describe('A list of types this type is very effect against.'),
  no_damage_from: type(TypeSummarySchema)
    .array()
    .describe('A list of types that have no effect on this type.'),
  half_damage_from: type(TypeSummarySchema)
    .array()
    .describe('A list of types that are not very effective against this type.'),
  double_damage_from: type(TypeSummarySchema)
    .array()
    .describe('A list of types that are very effective against this type.'),
})

export type TypeRelationships = typeof TypeRelationshipsSchema.infer

export const TypePastRelationshipsSchema = type({
  generation: GenerationSummarySchema.describe(
    'The last generation in which the referenced type had the listed damage relations',
  ),
  damage_relations: TypeRelationshipsSchema.describe(
    'The damage relations the referenced type had up to and including the listed generation',
  ),
})

export type TypePastRelationships = typeof TypePastRelationshipsSchema.infer

export const TypeGameIndexSchema = type({
  game_index: type('number.integer >= 0 & number.integer <= 2147483647').describe(
    'The internal id of an API resource within game data.',
  ),
  generation: GenerationSummarySchema.describe('The generation relevent to this game index.'),
})

export type TypeGameIndex = typeof TypeGameIndexSchema.infer

export const TypeNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type TypeName = typeof TypeNameSchema.infer

export const TypePokemonSchema = type({
  slot: type('number.integer >= 1 & number.integer <= 2').describe(
    "The order the Pokémon's types are listed in.",
  ),
  pokemon: PokemonSummarySchema.describe('The Pokémon that has the referenced type.'),
})

export type TypePokemon = typeof TypePokemonSchema.infer

export const TypeGameSpriteSchema = type({
  'name_icon?': type('string | null').describe(
    'The URL of the icon displaying the type name in this game, or null if unavailable.',
  ),
  'symbol_icon?': type('string | null').describe(
    'The URL of the type symbol icon in this game, or null if unavailable.',
  ),
})

export type TypeGameSprite = typeof TypeGameSpriteSchema.infer

export const TypeDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  damage_relations: TypeRelationshipsSchema.describe(
    'A detail of how effective this type is toward others and vice versa.',
  ),
  past_damage_relations: type(TypePastRelationshipsSchema)
    .array()
    .describe(
      'A list of details of how effective this type was toward others and vice versa in previous generations',
    ),
  game_indices: type(TypeGameIndexSchema)
    .array()
    .describe('A list of game indices relevent to this item by generation.'),
  generation: GenerationSummarySchema.describe('The generation this type was introduced in.'),
  move_damage_class: type(MoveDamageClassSummarySchema)
    .or('null')
    .describe('The class of damage inflicted by this type.'),
  names: type(TypeNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  pokemon: type(TypePokemonSchema)
    .array()
    .describe('A list of details of Pokémon that have this type.'),
  moves: type(MoveSummarySchema).array().describe('A list of moves that have this type.'),
  sprites: type({ '[string]': type({ '[string]': TypeGameSpriteSchema }) }).describe(
    'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
  ),
}).describe('Serializer for the Type resource')

export type TypeDetail = typeof TypeDetailSchema.infer

export const VersionNameSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The localized name for an API resource in a specific language.'),
  language: LanguageSummarySchema.describe('The language this name is in.'),
})

export type VersionName = typeof VersionNameSchema.infer

export const VersionDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  names: type(VersionNameSchema)
    .array()
    .describe('The name of this resource listed in different languages.'),
  version_group: VersionGroupSummarySchema.describe('The version group this version belongs to.'),
}).describe(
  "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
)

export type VersionDetail = typeof VersionDetailSchema.infer

export const VersionGroupDetailSchema = type({
  id: type('number.integer').describe('The identifier for this resource.'),
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The name for this resource.'),
  'order?': type('number.integer >= -1 & number.integer <= 32767 | null').describe(
    'Order for sorting. Almost by date of release, except similar versions are grouped together.',
  ),
  generation: GenerationSummarySchema.describe('The generation this version was introduced in.'),
  move_learn_methods: type(MoveLearnMethodSummarySchema)
    .array()
    .describe('A list of methods in which Pokémon can learn moves in this version group.'),
  pokedexes: type(PokedexSummarySchema)
    .array()
    .describe('A list of Pokédexes introduces in this version group.'),
  regions: type(RegionSummarySchema)
    .array()
    .describe('A list of regions that can be visited in this version group.'),
  versions: type(VersionSummarySchema).array().describe('The versions this version group owns.'),
})

export type VersionGroupDetail = typeof VersionGroupDetailSchema.infer

export const getApiV2MetaIndexHandler = defineHandler({
  response: { '~standard': PokeapiMetaResponseSchema['~standard'] },
})

export const getApiV2AbilityIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedAbilitySummaryListSchema['~standard'] },
})

export const getApiV2AbilityIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': AbilityDetailSchema['~standard'] },
})

export const getApiV2BerryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedBerrySummaryListSchema['~standard'] },
})

export const getApiV2BerryIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BerryDetailSchema['~standard'] },
})

export const getApiV2BerryFirmnessIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedBerryFirmnessSummaryListSchema['~standard'] },
})

export const getApiV2BerryFirmnessIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BerryFirmnessDetailSchema['~standard'] },
})

export const getApiV2BerryFlavorIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedBerryFlavorSummaryListSchema['~standard'] },
})

export const getApiV2BerryFlavorIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': BerryFlavorDetailSchema['~standard'] },
})

export const getApiV2CharacteristicIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedCharacteristicSummaryListSchema['~standard'] },
})

export const getApiV2CharacteristicIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CharacteristicDetailSchema['~standard'] },
})

export const getApiV2ContestTypeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedContestTypeSummaryListSchema['~standard'] },
})

export const getApiV2ContestTypeIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContestTypeDetailSchema['~standard'] },
})

export const getApiV2ContestEffectIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedContestEffectSummaryListSchema['~standard'] },
})

export const getApiV2ContestEffectIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ContestEffectDetailSchema['~standard'] },
})

export const getApiV2EggGroupIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEggGroupSummaryListSchema['~standard'] },
})

export const getApiV2EggGroupIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EggGroupDetailSchema['~standard'] },
})

export const getApiV2EncounterMethodIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEncounterMethodSummaryListSchema['~standard'] },
})

export const getApiV2EncounterMethodIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EncounterMethodDetailSchema['~standard'] },
})

export const getApiV2EncounterConditionIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEncounterConditionSummaryListSchema['~standard'] },
})

export const getApiV2EncounterConditionIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EncounterConditionDetailSchema['~standard'] },
})

export const getApiV2EncounterConditionValueIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEncounterConditionValueSummaryListSchema['~standard'] },
})

export const getApiV2EncounterConditionValueIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EncounterConditionValueDetailSchema['~standard'] },
})

export const getApiV2EvolutionChainIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedEvolutionChainSummaryListSchema['~standard'] },
})

export const getApiV2EvolutionChainIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EvolutionChainDetailSchema['~standard'] },
})

export const getApiV2EvolutionTriggerIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEvolutionTriggerSummaryListSchema['~standard'] },
})

export const getApiV2EvolutionTriggerIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EvolutionTriggerDetailSchema['~standard'] },
})

export const getApiV2EvolutionVariableIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedEvolutionVariableSummaryListSchema['~standard'] },
})

export const getApiV2EvolutionVariableIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': EvolutionVariableDetailSchema['~standard'] },
})

export const getApiV2GenerationIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedGenerationSummaryListSchema['~standard'] },
})

export const getApiV2GenerationIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GenerationDetailSchema['~standard'] },
})

export const getApiV2GenderIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedGenderSummaryListSchema['~standard'] },
})

export const getApiV2GenderIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GenderDetailSchema['~standard'] },
})

export const getApiV2GrowthRateIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedGrowthRateSummaryListSchema['~standard'] },
})

export const getApiV2GrowthRateIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': GrowthRateDetailSchema['~standard'] },
})

export const getApiV2ItemIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedItemSummaryListSchema['~standard'] },
})

export const getApiV2ItemIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemDetailSchema['~standard'] },
})

export const getApiV2ItemCategoryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedItemCategorySummaryListSchema['~standard'] },
})

export const getApiV2ItemCategoryIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemCategoryDetailSchema['~standard'] },
})

export const getApiV2ItemAttributeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedItemAttributeSummaryListSchema['~standard'] },
})

export const getApiV2ItemAttributeIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemAttributeDetailSchema['~standard'] },
})

export const getApiV2ItemFlingEffectIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedItemFlingEffectSummaryListSchema['~standard'] },
})

export const getApiV2ItemFlingEffectIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemFlingEffectDetailSchema['~standard'] },
})

export const getApiV2ItemPocketIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedItemPocketSummaryListSchema['~standard'] },
})

export const getApiV2ItemPocketIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': ItemPocketDetailSchema['~standard'] },
})

export const getApiV2CurrencyIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedCurrencySummaryListSchema['~standard'] },
})

export const getApiV2CurrencyIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': CurrencyDetailSchema['~standard'] },
})

export const getApiV2LanguageIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedLanguageSummaryListSchema['~standard'] },
})

export const getApiV2LanguageIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LanguageDetailSchema['~standard'] },
})

export const getApiV2LocationIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedLocationSummaryListSchema['~standard'] },
})

export const getApiV2LocationIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': LocationDetailSchema['~standard'] },
})

export const getApiV2LocationAreaIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedLocationAreaSummaryListSchema['~standard'] },
})

export const getApiV2LocationAreaIdIndexHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': LocationAreaDetailSchema['~standard'] },
})

export const getApiV2MachineIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedMachineSummaryListSchema['~standard'] },
})

export const getApiV2MachineIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MachineDetailSchema['~standard'] },
})

export const getApiV2MoveIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveSummaryListSchema['~standard'] },
})

export const getApiV2MoveIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveDetailSchema['~standard'] },
})

export const getApiV2MoveAilmentIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveMetaAilmentSummaryListSchema['~standard'] },
})

export const getApiV2MoveAilmentIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveMetaAilmentDetailSchema['~standard'] },
})

export const getApiV2MoveBattleStyleIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveBattleStyleSummaryListSchema['~standard'] },
})

export const getApiV2MoveBattleStyleIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveBattleStyleDetailSchema['~standard'] },
})

export const getApiV2MoveCategoryIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveMetaCategorySummaryListSchema['~standard'] },
})

export const getApiV2MoveCategoryIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveMetaCategoryDetailSchema['~standard'] },
})

export const getApiV2MoveDamageClassIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveDamageClassSummaryListSchema['~standard'] },
})

export const getApiV2MoveDamageClassIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveDamageClassDetailSchema['~standard'] },
})

export const getApiV2MoveLearnMethodIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveLearnMethodSummaryListSchema['~standard'] },
})

export const getApiV2MoveLearnMethodIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveLearnMethodDetailSchema['~standard'] },
})

export const getApiV2MoveTargetIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedMoveTargetSummaryListSchema['~standard'] },
})

export const getApiV2MoveTargetIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': MoveTargetDetailSchema['~standard'] },
})

export const getApiV2NatureIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedNatureSummaryListSchema['~standard'] },
})

export const getApiV2NatureIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': NatureDetailSchema['~standard'] },
})

export const getApiV2PalParkAreaIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPalParkAreaSummaryListSchema['~standard'] },
})

export const getApiV2PalParkAreaIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PalParkAreaDetailSchema['~standard'] },
})

export const getApiV2PokedexIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokedexSummaryListSchema['~standard'] },
})

export const getApiV2PokedexIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokedexDetailSchema['~standard'] },
})

export const getApiV2PokemonIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonSummaryListSchema['~standard'] },
})

export const getApiV2PokemonIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonDetailSchema['~standard'] },
})

export const getApiV2PokemonColorIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonColorSummaryListSchema['~standard'] },
})

export const getApiV2PokemonColorIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonColorDetailSchema['~standard'] },
})

export const getApiV2PokemonFormIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonFormSummaryListSchema['~standard'] },
})

export const getApiV2PokemonFormIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonFormDetailSchema['~standard'] },
})

export const getApiV2PokemonHabitatIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonHabitatSummaryListSchema['~standard'] },
})

export const getApiV2PokemonHabitatIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonHabitatDetailSchema['~standard'] },
})

export const getApiV2PokemonShapeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonShapeSummaryListSchema['~standard'] },
})

export const getApiV2PokemonShapeIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonShapeDetailSchema['~standard'] },
})

export const getApiV2PokemonSpeciesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokemonSpeciesSummaryListSchema['~standard'] },
})

export const getApiV2PokemonSpeciesIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokemonSpeciesDetailSchema['~standard'] },
})

export const getApiV2PokeathlonStatIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedPokeathlonStatSummaryListSchema['~standard'] },
})

export const getApiV2PokeathlonStatIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': PokeathlonStatDetailSchema['~standard'] },
})

export const getApiV2RegionIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedRegionSummaryListSchema['~standard'] },
})

export const getApiV2RegionIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RegionDetailSchema['~standard'] },
})

export const getApiV2StatIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedStatSummaryListSchema['~standard'] },
})

export const getApiV2StatIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': StatDetailSchema['~standard'] },
})

export const getApiV2SuperContestEffectIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': PaginatedSuperContestEffectSummaryListSchema['~standard'] },
})

export const getApiV2SuperContestEffectIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SuperContestEffectDetailSchema['~standard'] },
})

export const getApiV2TypeIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedTypeSummaryListSchema['~standard'] },
})

export const getApiV2TypeIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': TypeDetailSchema['~standard'] },
})

export const getApiV2VersionIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedVersionSummaryListSchema['~standard'] },
})

export const getApiV2VersionIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VersionDetailSchema['~standard'] },
})

export const getApiV2VersionGroupIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'q?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaginatedVersionGroupSummaryListSchema['~standard'] },
})

export const getApiV2VersionGroupIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': VersionGroupDetailSchema['~standard'] },
})

export const getApiV2PokemonPokemonIdEncountersHandler = defineHandler({
  param: {
    '~standard': type({
      pokemon_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': type(PokemonEncounterResponseSchema).array()['~standard'] },
})
