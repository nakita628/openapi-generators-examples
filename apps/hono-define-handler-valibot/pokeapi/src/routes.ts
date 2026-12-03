import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const VersionGroupSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type VersionGroupSummary = v.InferOutput<typeof VersionGroupSummarySchema>

export const LanguageSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LanguageSummary = v.InferOutput<typeof LanguageSummarySchema>

export const AbilityChangeEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type AbilityChangeEffectText = v.InferOutput<typeof AbilityChangeEffectTextSchema>

export const AbilityChangeSchema = v.object({
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which the previous effect of this ability originated.'),
  ),
  effect_entries: v.pipe(
    v.array(AbilityChangeEffectTextSchema),
    v.description('The previous effect of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type AbilityChange = v.InferOutput<typeof AbilityChangeSchema>

export const GenerationSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type GenerationSummary = v.InferOutput<typeof GenerationSummarySchema>

export const AbilityNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type AbilityName = v.InferOutput<typeof AbilityNameSchema>

export const AbilityEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  short_effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('The localized effect text in brief.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type AbilityEffectText = v.InferOutput<typeof AbilityEffectTextSchema>

export const AbilityFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.string(),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this text resource is in.')),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group that uses this flavor text.'),
  ),
})

export type AbilityFlavorText = v.InferOutput<typeof AbilityFlavorTextSchema>

export const PokemonSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonSummary = v.InferOutput<typeof PokemonSummarySchema>

export const AbilityPokemonDetailSchema = v.object({
  is_hidden: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not this a hidden ability for the referenced Pokémon.'),
    ),
  ),
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
    v.description(
      "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
    ),
  ),
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon this ability could belong to.')),
})

export type AbilityPokemonDetail = v.InferOutput<typeof AbilityPokemonDetailSchema>

export const AbilityDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  is_main_series: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this ability originated in the main series of the video games.',
      ),
    ),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation this ability originated in.'),
  ),
  names: v.pipe(
    v.array(AbilityNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  effect_entries: v.pipe(
    v.array(AbilityEffectTextSchema),
    v.description('The effect of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  effect_changes: v.pipe(
    v.array(AbilityChangeSchema),
    v.description('The list of previous effects this ability has had across version groups.'),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(AbilityFlavorTextSchema),
    v.description('The flavor text of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon: v.pipe(
    v.array(AbilityPokemonDetailSchema),
    v.description('A list of Pokémon that could potentially have this ability.'),
    v.metadata({ readOnly: true }),
  ),
})

export type AbilityDetail = v.InferOutput<typeof AbilityDetailSchema>

export const AbilitySummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type AbilitySummary = v.InferOutput<typeof AbilitySummarySchema>

export const BerryFirmnessSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type BerryFirmnessSummary = v.InferOutput<typeof BerryFirmnessSummarySchema>

export const BerryFlavorSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type BerryFlavorSummary = v.InferOutput<typeof BerryFlavorSummarySchema>

export const BerryFlavorMapSchema = v.object({
  potency: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('How powerful the referenced flavor is for this berry.'),
  ),
  flavor: v.pipe(BerryFlavorSummarySchema, v.description('The referenced berry flavor.')),
})

export type BerryFlavorMap = v.InferOutput<typeof BerryFlavorMapSchema>

export const ItemSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemSummary = v.InferOutput<typeof ItemSummarySchema>

export const TypeSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type TypeSummary = v.InferOutput<typeof TypeSummarySchema>

export const BerryDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  growth_time: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
      ),
    ),
  ),
  max_harvest: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(15))),
      v.description(
        'The maximum number of these berries that can grow on one tree in Generation IV.',
      ),
    ),
  ),
  natural_gift_power: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The power of the move "Natural Gift" when used with this Berry.'),
    ),
  ),
  size: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The size of this Berry, in millimeters.'),
    ),
  ),
  smoothness: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(20), v.maxValue(60))),
      v.description('The smoothness of this Berry, used in making Pokéblocks or Poffins.'),
    ),
  ),
  soil_dryness: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(4), v.maxValue(35))),
      v.description(
        'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
      ),
    ),
  ),
  firmness: v.pipe(
    v.union([BerryFirmnessSummarySchema, v.null()]),
    v.description('The firmness of this berry, used in making Pokéblocks or Poffins.'),
  ),
  flavors: v.pipe(
    v.array(BerryFlavorMapSchema),
    v.description(
      'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
    ),
    v.metadata({ readOnly: true }),
  ),
  item: v.pipe(
    ItemSummarySchema,
    v.description(
      'Berries are actually items. This is a reference to the item specific data for this berry.',
    ),
  ),
  natural_gift_type: v.pipe(
    v.union([TypeSummarySchema, v.null()]),
    v.description('The type inherited by "Natural Gift" when used with this Berry.'),
  ),
})

export type BerryDetail = v.InferOutput<typeof BerryDetailSchema>

export const BerrySummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type BerrySummary = v.InferOutput<typeof BerrySummarySchema>

export const BerryFirmnessNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type BerryFirmnessName = v.InferOutput<typeof BerryFirmnessNameSchema>

export const BerryFirmnessDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  berries: v.pipe(
    v.array(BerrySummarySchema),
    v.description('A list of the berries with this firmness.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(BerryFirmnessNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type BerryFirmnessDetail = v.InferOutput<typeof BerryFirmnessDetailSchema>

export const BerryFlavorBerryMapSchema = v.object({
  potency: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('How powerful the referenced flavor is for this berry.'),
  ),
  berry: v.pipe(BerrySummarySchema, v.description('The berry with the referenced flavor.')),
})

export type BerryFlavorBerryMap = v.InferOutput<typeof BerryFlavorBerryMapSchema>

export const ContestTypeSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ContestTypeSummary = v.InferOutput<typeof ContestTypeSummarySchema>

export const BerryFlavorNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type BerryFlavorName = v.InferOutput<typeof BerryFlavorNameSchema>

export const BerryFlavorDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  berries: v.pipe(
    v.array(BerryFlavorBerryMapSchema),
    v.description('A list of the berries with this flavor.'),
    v.metadata({ readOnly: true }),
  ),
  contest_type: v.pipe(
    ContestTypeSummarySchema,
    v.description('The contest type that correlates with this berry flavor.'),
  ),
  names: v.pipe(
    v.array(BerryFlavorNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type BerryFlavorDetail = v.InferOutput<typeof BerryFlavorDetailSchema>

export const CharacteristicDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type CharacteristicDescription = v.InferOutput<typeof CharacteristicDescriptionSchema>

export const StatSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type StatSummary = v.InferOutput<typeof StatSummarySchema>

export const CharacteristicDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  gene_modulo: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The remainder of the highest stat/IV divided by 5.'),
  ),
  possible_values: v.pipe(
    v.array(v.pipe(v.number(), v.integer())),
    v.description(
      'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
    ),
    v.metadata({ readOnly: true }),
  ),
  highest_stat: v.pipe(
    StatSummarySchema,
    v.description('The stat which results in this characteristic.'),
  ),
  descriptions: v.pipe(
    v.array(CharacteristicDescriptionSchema),
    v.description('The descriptions of this characteristic listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type CharacteristicDetail = v.InferOutput<typeof CharacteristicDetailSchema>

export const CharacteristicSummarySchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type CharacteristicSummary = v.InferOutput<typeof CharacteristicSummarySchema>

export const ContestEffectEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type ContestEffectEffectText = v.InferOutput<typeof ContestEffectEffectTextSchema>

export const ContestEffectFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(500)),
    v.description('The localized flavor text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ContestEffectFlavorText = v.InferOutput<typeof ContestEffectFlavorTextSchema>

export const ContestEffectDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  appeal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('The base number of hearts the user of this move gets.'),
  ),
  jam: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description("The base number of hearts the user's opponent loses."),
  ),
  effect_entries: v.pipe(
    v.array(ContestEffectEffectTextSchema),
    v.description('The result of this contest effect listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(ContestEffectFlavorTextSchema),
    v.description('The flavor text of this contest effect listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ContestEffectDetail = v.InferOutput<typeof ContestEffectDetailSchema>

export const ContestEffectSummarySchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ContestEffectSummary = v.InferOutput<typeof ContestEffectSummarySchema>

export const ContestTypeNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this contest.'),
  ),
  color: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(10)),
    v.description("The color associated with this contest's name."),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language that this name is in.')),
})

export type ContestTypeName = v.InferOutput<typeof ContestTypeNameSchema>

export const ContestTypeDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  berry_flavor: v.pipe(
    BerryFlavorSummarySchema,
    v.description('The berry flavor that correlates with this contest type.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(ContestTypeNameSchema),
    v.description('The name of this contest type listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ContestTypeDetail = v.InferOutput<typeof ContestTypeDetailSchema>

export const CurrencyNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type CurrencyName = v.InferOutput<typeof CurrencyNameSchema>

export const CurrencyDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(CurrencyNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type CurrencyDetail = v.InferOutput<typeof CurrencyDetailSchema>

export const CurrencySummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type CurrencySummary = v.InferOutput<typeof CurrencySummarySchema>

export const EggGroupNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EggGroupName = v.InferOutput<typeof EggGroupNameSchema>

export const PokemonSpeciesSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonSpeciesSummary = v.InferOutput<typeof PokemonSpeciesSummarySchema>

export const EggGroupDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(EggGroupNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of all Pokémon species that are members of this egg group.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EggGroupDetail = v.InferOutput<typeof EggGroupDetailSchema>

export const EggGroupSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EggGroupSummary = v.InferOutput<typeof EggGroupSummarySchema>

export const EncounterConditionValueSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterConditionValueSummary = v.InferOutput<
  typeof EncounterConditionValueSummarySchema
>

export const EncounterConditionNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EncounterConditionName = v.InferOutput<typeof EncounterConditionNameSchema>

export const EncounterConditionDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  values: v.pipe(
    v.array(EncounterConditionValueSummarySchema),
    v.description('A list of possible values for this encounter condition.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(EncounterConditionNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterConditionDetail = v.InferOutput<typeof EncounterConditionDetailSchema>

export const EncounterConditionSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterConditionSummary = v.InferOutput<typeof EncounterConditionSummarySchema>

export const EncounterConditionValueNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EncounterConditionValueName = v.InferOutput<typeof EncounterConditionValueNameSchema>

export const EncounterConditionValueDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  condition: v.pipe(
    EncounterConditionSummarySchema,
    v.description('The condition this encounter condition value pertains to.'),
  ),
  names: v.pipe(
    v.array(EncounterConditionValueNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterConditionValueDetail = v.InferOutput<
  typeof EncounterConditionValueDetailSchema
>

export const EncounterMethodNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EncounterMethodName = v.InferOutput<typeof EncounterMethodNameSchema>

export const EncounterMethodDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(32767))),
      v.description('A good value for sorting.'),
    ),
  ),
  names: v.pipe(
    v.array(EncounterMethodNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterMethodDetail = v.InferOutput<typeof EncounterMethodDetailSchema>

export const EncounterMethodSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EncounterMethodSummary = v.InferOutput<typeof EncounterMethodSummarySchema>

export const EncounterPokemonDetailSchema = v.partial(
  v.object({
    min_perfect_ivs: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(6))),
      v.description('The minimum number of perfect IVs, or null if unspecified.'),
    ),
    always_shiny: v.pipe(
      v.boolean(),
      v.description('Whether the encountered Pokémon is always shiny.'),
    ),
    never_shiny: v.pipe(
      v.boolean(),
      v.description('Whether the encountered Pokémon can never be shiny.'),
    ),
    is_alpha: v.pipe(
      v.boolean(),
      v.description('Whether the encountered Pokémon is an alpha Pokémon.'),
    ),
  }),
)

export type EncounterPokemonDetail = v.InferOutput<typeof EncounterPokemonDetailSchema>

export const EvolutionTriggerSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionTriggerSummary = v.InferOutput<typeof EvolutionTriggerSummarySchema>

export const MoveSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveSummary = v.InferOutput<typeof MoveSummarySchema>

export const LocationSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LocationSummary = v.InferOutput<typeof LocationSummarySchema>

export const RegionSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type RegionSummary = v.InferOutput<typeof RegionSummarySchema>

export const PokemonFormSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonFormSummary = v.InferOutput<typeof PokemonFormSummarySchema>

export const NatureSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type NatureSummary = v.InferOutput<typeof NatureSummarySchema>

export const EvolutionVariableSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionVariableSummary = v.InferOutput<typeof EvolutionVariableSummarySchema>

export const EvolutionConditionExpressionSchema = v.object({
  expression: v.pipe(
    v.string(),
    v.description(
      "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
    ),
  ),
  percentage_chance: v.pipe(
    v.nullable(v.number()),
    v.description('Percentage chance of evolution under this condition (0-100)'),
  ),
  variables: v.pipe(
    v.array(EvolutionVariableSummarySchema),
    v.description('Evolution variables referenced in the expression'),
  ),
})

export type EvolutionConditionExpression = v.InferOutput<typeof EvolutionConditionExpressionSchema>

export const PokemonEvolutionSchema = v.object({
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which these evolution requirements apply.'),
  ),
  is_default: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
      ),
    ),
  ),
  item: v.pipe(
    v.union([ItemSummarySchema, v.null()]),
    v.description('The item required to cause evolution this into Pokémon species.'),
  ),
  trigger: v.pipe(
    EvolutionTriggerSummarySchema,
    v.description('The type of event that triggers evolution into this Pokémon species.'),
  ),
  gender: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
      ),
    ),
  ),
  held_item: v.pipe(
    v.union([ItemSummarySchema, v.null()]),
    v.description(
      'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
    ),
  ),
  known_move: v.pipe(
    v.union([MoveSummarySchema, v.null()]),
    v.description(
      'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  ),
  known_move_type: v.pipe(
    v.union([TypeSummarySchema, v.null()]),
    v.description(
      'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  ),
  location: v.pipe(
    v.union([LocationSummarySchema, v.null()]),
    v.description('The location the evolution must be triggered at.'),
  ),
  min_level: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
      v.description(
        'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
      ),
    ),
  ),
  min_happiness: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
      ),
    ),
  ),
  min_beauty: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
      ),
    ),
  ),
  min_affection: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
      ),
    ),
  ),
  near_special_rock: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
      ),
    ),
  ),
  needs_multiplayer: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
      ),
    ),
  ),
  needs_overworld_rain: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
      ),
    ),
  ),
  party_species: v.pipe(
    v.union([PokemonSpeciesSummarySchema, v.null()]),
    v.description(
      'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
    ),
  ),
  party_type: v.pipe(
    v.union([TypeSummarySchema, v.null()]),
    v.description(
      'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
    ),
  ),
  relative_physical_stats: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(1))),
      v.description(
        "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
      ),
    ),
  ),
  time_of_day: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10)),
      v.description('The required time of day. Day or night.'),
    ),
  ),
  trade_species: v.pipe(
    v.union([PokemonSpeciesSummarySchema, v.null()]),
    v.description('Pokémon species for which this one must be traded.'),
  ),
  turn_upside_down: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
      ),
    ),
  ),
  region: v.pipe(
    v.union([RegionSummarySchema, v.null()]),
    v.description('The required region in which this evolution can occur.'),
  ),
  required_pokemon_form: v.pipe(
    v.union([PokemonFormSummarySchema, v.null()]),
    v.description('The Pokémon form required before evolving, or null if unrestricted.'),
  ),
  evolved_pokemon_form: v.pipe(
    v.union([PokemonFormSummarySchema, v.null()]),
    v.description('The Pokémon form produced by this evolution, or null if unspecified.'),
  ),
  used_move: v.pipe(
    v.union([MoveSummarySchema, v.null()]),
    v.description(
      'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    ),
  ),
  min_move_count: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
      ),
    ),
  ),
  min_steps: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
      ),
    ),
  ),
  min_damage_taken: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
      ),
    ),
  ),
  allowed_natures: v.pipe(
    v.nullable(v.array(NatureSummarySchema)),
    v.description('The natures that allow this evolution, or null if unrestricted.'),
    v.metadata({ readOnly: true }),
  ),
  condition_expression: v.pipe(
    v.union([EvolutionConditionExpressionSchema, v.null()]),
    v.description(
      'An additional evolution condition expressed in reverse Polish notation, or null if none.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonEvolution = v.InferOutput<typeof PokemonEvolutionSchema>

type EvolutionChainLinkType = {
  is_baby: boolean
  species: v.InferOutput<typeof PokemonSpeciesSummarySchema>
  evolution_details: v.InferOutput<typeof PokemonEvolutionSchema>[]
  evolves_to: EvolutionChainLinkType[]
}

export const EvolutionChainLinkSchema: v.GenericSchema<EvolutionChainLinkType> = v.object({
  is_baby: v.pipe(
    v.boolean(),
    v.description(
      'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
    ),
  ),
  species: v.pipe(
    PokemonSpeciesSummarySchema,
    v.description('The Pokémon species at this point in the evolution chain.'),
  ),
  evolution_details: v.pipe(
    v.array(PokemonEvolutionSchema),
    v.description(
      'All details regarding the specific details of the referenced Pokémon species evolution.',
    ),
  ),
  evolves_to: v.pipe(
    v.array(v.lazy(() => EvolutionChainLinkSchema)),
    v.description('A List of chain objects.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionChainLink = v.InferOutput<typeof EvolutionChainLinkSchema>

export const EvolutionChainDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  baby_trigger_item: v.pipe(
    v.union([ItemSummarySchema, v.null()]),
    v.description(
      'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
    ),
  ),
  chain: v.pipe(
    EvolutionChainLinkSchema,
    v.description(
      'The base chain link object. Each link contains evolution details for a Pokémon in the chain. Each link references the next Pokémon in the natural evolution order.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionChainDetail = v.InferOutput<typeof EvolutionChainDetailSchema>

export const EvolutionChainSummarySchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionChainSummary = v.InferOutput<typeof EvolutionChainSummarySchema>

export const EvolutionTriggerNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EvolutionTriggerName = v.InferOutput<typeof EvolutionTriggerNameSchema>

export const EvolutionTriggerDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(EvolutionTriggerNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of pokemon species that result from this evolution trigger.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionTriggerDetail = v.InferOutput<typeof EvolutionTriggerDetailSchema>

export const EvolutionVariableDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EvolutionVariableDescription = v.InferOutput<typeof EvolutionVariableDescriptionSchema>

export const EvolutionVariableNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type EvolutionVariableName = v.InferOutput<typeof EvolutionVariableNameSchema>

export const EvolutionVariableDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  symbol: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(10)),
    v.description('The symbol used for this variable in evolution condition expressions.'),
  ),
  data_type: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description('The data type of this variable.'),
    ),
  ),
  source: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(20)),
      v.description('The source of the variable value.'),
    ),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which this variable was introduced.'),
  ),
  names: v.pipe(
    v.array(EvolutionVariableNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  descriptions: v.pipe(
    v.array(EvolutionVariableDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type EvolutionVariableDetail = v.InferOutput<typeof EvolutionVariableDetailSchema>

export const ExperienceSchema = v.object({
  level: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
    v.description('The level gained.'),
  ),
  experience: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The amount of experience required to reach the referenced level.'),
  ),
})

export type Experience = v.InferOutput<typeof ExperienceSchema>

export const GenderPokemonSpeciesSchema = v.object({
  rate: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The chance of this Pokémon being female, in eighths; or -1 for genderless.'),
  ),
  pokemon_species: v.pipe(
    PokemonSpeciesSummarySchema,
    v.description('A Pokémon species that can be the referenced gender.'),
  ),
})

export type GenderPokemonSpecies = v.InferOutput<typeof GenderPokemonSpeciesSchema>

export const GenderDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  pokemon_species_details: v.pipe(
    v.array(GenderPokemonSpeciesSchema),
    v.description(
      'A list of Pokémon species that can be this gender and how likely it is that they will be.',
    ),
    v.metadata({ readOnly: true }),
  ),
  required_for_evolution: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description(
      'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type GenderDetail = v.InferOutput<typeof GenderDetailSchema>

export const GenderSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type GenderSummary = v.InferOutput<typeof GenderSummarySchema>

export const GenerationNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type GenerationName = v.InferOutput<typeof GenerationNameSchema>

export const GenerationDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  abilities: v.pipe(
    v.array(AbilitySummarySchema),
    v.description('A list of abilities that were introduced in this generation.'),
    v.metadata({ readOnly: true }),
  ),
  main_region: v.pipe(
    RegionSummarySchema,
    v.description('The main region travelled in this generation.'),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that were introduced in this generation.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(GenerationNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of Pokémon species that were introduced in this generation.'),
    v.metadata({ readOnly: true }),
  ),
  types: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types that were introduced in this generation.'),
    v.metadata({ readOnly: true }),
  ),
  version_groups: v.pipe(
    v.array(VersionGroupSummarySchema),
    v.description('A list of version groups that were introduced in this generation.'),
    v.metadata({ readOnly: true }),
  ),
})

export type GenerationDetail = v.InferOutput<typeof GenerationDetailSchema>

export const GrowthRateDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type GrowthRateDescription = v.InferOutput<typeof GrowthRateDescriptionSchema>

export const GrowthRateDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  formula: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(500)),
    v.description(
      'The formula used to calculate the rate at which the Pokémon species gains level.',
    ),
  ),
  descriptions: v.pipe(
    v.array(GrowthRateDescriptionSchema),
    v.description('The descriptions of this characteristic listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  levels: v.pipe(
    v.array(ExperienceSchema),
    v.description(
      'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
    ),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of Pokémon species that gain levels at this growth rate.'),
    v.metadata({ readOnly: true }),
  ),
})

export type GrowthRateDetail = v.InferOutput<typeof GrowthRateDetailSchema>

export const GrowthRateSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type GrowthRateSummary = v.InferOutput<typeof GrowthRateSummarySchema>

export const ItemAttributeDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemAttributeDescription = v.InferOutput<typeof ItemAttributeDescriptionSchema>

export const ItemAttributeNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemAttributeName = v.InferOutput<typeof ItemAttributeNameSchema>

export const ItemAttributeDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  descriptions: v.pipe(
    v.array(ItemAttributeDescriptionSchema),
    v.description('The description of this item attribute listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  items: v.pipe(
    v.array(ItemSummarySchema),
    v.description('A list of items that have this attribute.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(ItemAttributeNameSchema),
    v.description('The name of this item attribute listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemAttributeDetail = v.InferOutput<typeof ItemAttributeDetailSchema>

export const ItemAttributeSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemAttributeSummary = v.InferOutput<typeof ItemAttributeSummarySchema>

export const ItemCategoryNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemCategoryName = v.InferOutput<typeof ItemCategoryNameSchema>

export const ItemPocketSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemPocketSummary = v.InferOutput<typeof ItemPocketSummarySchema>

export const ItemCategoryDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  items: v.pipe(
    v.array(ItemSummarySchema),
    v.description('A list of items that are a part of this category.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(ItemCategoryNameSchema),
    v.description('The name of this item category listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pocket: v.pipe(
    ItemPocketSummarySchema,
    v.description('The pocket items in this category would be put in.'),
  ),
})

export type ItemCategoryDetail = v.InferOutput<typeof ItemCategoryDetailSchema>

export const ItemCategorySummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemCategorySummary = v.InferOutput<typeof ItemCategorySummarySchema>

export const ItemFlingEffectSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemFlingEffectSummary = v.InferOutput<typeof ItemFlingEffectSummarySchema>

export const ItemEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  short_effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('The localized effect text in brief.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type ItemEffectText = v.InferOutput<typeof ItemEffectTextSchema>

export const ItemFlavorTextSchema = v.object({
  text: v.pipe(
    v.string(),
    v.description('The localized flavor text for an API resource in a specific language.'),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group which uses this flavor text.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemFlavorText = v.InferOutput<typeof ItemFlavorTextSchema>

export const ItemGameIndexSchema = v.object({
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The internal id of an API resource within game data.'),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation relevent to this game index.'),
  ),
})

export type ItemGameIndex = v.InferOutput<typeof ItemGameIndexSchema>

export const ItemPriceSchema = v.object({
  purchase_price: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description(
        'The purchase price in this currency and version group, or null if unavailable.',
      ),
    ),
  ),
  sell_price: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))),
      v.description('The sell price in this currency and version group, or null if unavailable.'),
    ),
  ),
  currency: v.pipe(CurrencySummarySchema, v.description('The currency used for this price.')),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group to which this price applies.'),
  ),
})

export type ItemPrice = v.InferOutput<typeof ItemPriceSchema>

export const ItemNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemName = v.InferOutput<typeof ItemNameSchema>

export const VersionSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type VersionSummary = v.InferOutput<typeof VersionSummarySchema>

export const PokemonHeldItemVersionSchema = v.object({
  rarity: v.pipe(v.pipe(v.number(), v.integer()), v.description('How often the item is held.')),
  version: v.pipe(VersionSummarySchema, v.description('The version in which the item is held.')),
})

export type PokemonHeldItemVersion = v.InferOutput<typeof PokemonHeldItemVersionSchema>

export const PokemonHeldItemSchema = v.object({
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon that holds this item.')),
  version_details: v.pipe(
    v.array(PokemonHeldItemVersionSchema),
    v.description('The details for the version that this item is held in by the Pokémon.'),
  ),
})

export type PokemonHeldItem = v.InferOutput<typeof PokemonHeldItemSchema>

export const ItemSpritesSchema = v.object({
  default: v.pipe(v.nullable(v.string()), v.description('The default depiction of this item.')),
})

export type ItemSprites = v.InferOutput<typeof ItemSpritesSchema>

export const MachineSummarySchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MachineSummary = v.InferOutput<typeof MachineSummarySchema>

export const ItemMachineSchema = v.object({
  machine: v.pipe(
    MachineSummarySchema,
    v.description('The machine that teaches a move from an item.'),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group of this specific machine.'),
  ),
})

export type ItemMachine = v.InferOutput<typeof ItemMachineSchema>

export const ItemDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  fling_power: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(130))),
      v.description('The power of the move Fling when used with this item.'),
    ),
  ),
  fling_effect: v.pipe(
    v.union([ItemFlingEffectSummarySchema, v.null()]),
    v.description('The effect of the move Fling when used with this item.'),
  ),
  attributes: v.pipe(
    v.array(ItemAttributeSummarySchema),
    v.description('A list of attributes this item has.'),
    v.metadata({ readOnly: true }),
  ),
  category: v.pipe(
    ItemCategorySummarySchema,
    v.description('The category of items this item falls into.'),
  ),
  effect_entries: v.pipe(
    v.array(ItemEffectTextSchema),
    v.description('The effect of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(ItemFlavorTextSchema),
    v.description('The flavor text of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  game_indices: v.pipe(
    v.array(ItemGameIndexSchema),
    v.description('A list of game indices relevent to this item by generation.'),
    v.metadata({ readOnly: true }),
  ),
  prices: v.pipe(
    v.array(ItemPriceSchema),
    v.description(
      'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
    ),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(ItemNameSchema),
    v.description('The name of this item listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  held_by_pokemon: v.pipe(
    v.array(PokemonHeldItemSchema),
    v.description('A list of Pokémon that might be found in the wild holding this item.'),
    v.metadata({ readOnly: true }),
  ),
  sprites: v.pipe(
    ItemSpritesSchema,
    v.description('A set of sprites used to depict this item in the game.'),
    v.metadata({ readOnly: true }),
  ),
  baby_trigger_for: v.pipe(
    v.union([EvolutionChainSummarySchema, v.null()]),
    v.description('An evolution chain this item requires to produce a bay during mating.'),
    v.metadata({ readOnly: true }),
  ),
  machines: v.pipe(
    v.array(ItemMachineSchema),
    v.description('A list of the machines related to this item.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemDetail = v.InferOutput<typeof ItemDetailSchema>

export const ItemFlingEffectEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type ItemFlingEffectEffectText = v.InferOutput<typeof ItemFlingEffectEffectTextSchema>

export const ItemFlingEffectDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  effect_entries: v.pipe(
    v.array(ItemFlingEffectEffectTextSchema),
    v.description('The result of this fling effect listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  items: v.pipe(
    v.array(ItemSummarySchema),
    v.description('A list of items that have this fling effect.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemFlingEffectDetail = v.InferOutput<typeof ItemFlingEffectDetailSchema>

export const ItemPocketNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type ItemPocketName = v.InferOutput<typeof ItemPocketNameSchema>

export const ItemPocketDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  categories: v.pipe(
    v.array(ItemCategorySummarySchema),
    v.description('A list of item categories that are relevant to this item pocket.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(ItemPocketNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type ItemPocketDetail = v.InferOutput<typeof ItemPocketDetailSchema>

export const LanguageNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type LanguageName = v.InferOutput<typeof LanguageNameSchema>

export const LanguageDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  official: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not the games are published in this language.')),
  ),
  iso639: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(10)),
    v.description(
      'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
    ),
  ),
  iso3166: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(2)),
    v.description(
      'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
    ),
  ),
  names: v.pipe(
    v.array(LanguageNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LanguageDetail = v.InferOutput<typeof LanguageDetailSchema>

export const LocationAreaEncounterVersionDetailSchema = v.object({
  rate: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The chance of an encounter to occur.'),
  ),
  version: v.pipe(
    VersionSummarySchema,
    v.description(
      'The version of the game in which the encounter can occur with the given chance.',
    ),
  ),
})

export type LocationAreaEncounterVersionDetail = v.InferOutput<
  typeof LocationAreaEncounterVersionDetailSchema
>

export const LocationAreaEncounterRateSchema = v.object({
  encounter_method: v.pipe(
    EncounterMethodSummarySchema,
    v.description('The method in which Pokémon may be encountered in an area..'),
  ),
  version_details: v.pipe(
    v.array(LocationAreaEncounterVersionDetailSchema),
    v.description('The chance of the encounter to occur on a version of the game.'),
  ),
})

export type LocationAreaEncounterRate = v.InferOutput<typeof LocationAreaEncounterRateSchema>

export const LocationAreaNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type LocationAreaName = v.InferOutput<typeof LocationAreaNameSchema>

export const LocationAreaEncounterDetailSchema = v.object({
  min_level: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The lowest level the Pokémon could be encountered at.'),
  ),
  max_level: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The highest level the Pokémon could be encountered at.'),
  ),
  chance: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 0),
    v.description('Percent chance that this encounter will occur.'),
  ),
  method: v.optional(
    v.pipe(
      EncounterMethodSummarySchema,
      v.description('The method by which this encounter happens.'),
    ),
  ),
  condition_values: v.pipe(
    v.array(EncounterConditionValueSummarySchema),
    v.description('A list of condition values that must be in effect for this encounter to occur.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_details: v.pipe(
    v.union([EncounterPokemonDetailSchema, v.null()]),
    v.description('Additional properties of the encountered Pokémon, or null if unspecified.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LocationAreaEncounterDetail = v.InferOutput<typeof LocationAreaEncounterDetailSchema>

export const LocationAreaPokemonEncounterVersionSchema = v.object({
  version: v.pipe(
    VersionSummarySchema,
    v.description('The game version this encounter happens in.'),
  ),
  max_chance: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total percentage of all encounter potential.'),
  ),
  encounter_details: v.pipe(
    v.array(LocationAreaEncounterDetailSchema),
    v.description('A list of encounters and their specifics.'),
  ),
})

export type LocationAreaPokemonEncounterVersion = v.InferOutput<
  typeof LocationAreaPokemonEncounterVersionSchema
>

export const LocationAreaPokemonEncounterSchema = v.object({
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon being encountered.')),
  version_details: v.pipe(
    v.array(LocationAreaPokemonEncounterVersionSchema),
    v.description(
      'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
    ),
  ),
})

export type LocationAreaPokemonEncounter = v.InferOutput<typeof LocationAreaPokemonEncounterSchema>

export const LocationAreaDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The internal id of an API resource within game data.'),
  ),
  encounter_method_rates: v.pipe(
    v.array(LocationAreaEncounterRateSchema),
    v.description(
      'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
    ),
    v.metadata({ readOnly: true }),
  ),
  location: v.pipe(
    LocationSummarySchema,
    v.description('The region this location area can be found in.'),
  ),
  names: v.pipe(
    v.array(LocationAreaNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_encounters: v.pipe(
    v.array(LocationAreaPokemonEncounterSchema),
    v.description(
      'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
    ),
    v.metadata({ readOnly: true }),
  ),
})

export type LocationAreaDetail = v.InferOutput<typeof LocationAreaDetailSchema>

export const LocationAreaSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LocationAreaSummary = v.InferOutput<typeof LocationAreaSummarySchema>

export const LocationNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type LocationName = v.InferOutput<typeof LocationNameSchema>

export const LocationGameIndexSchema = v.object({
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The internal id of an API resource within game data.'),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation relevent to this game index.'),
  ),
})

export type LocationGameIndex = v.InferOutput<typeof LocationGameIndexSchema>

export const LocationDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  region: v.pipe(
    v.union([RegionSummarySchema, v.null()]),
    v.description('The region this location can be found in.'),
  ),
  names: v.pipe(
    v.array(LocationNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  game_indices: v.pipe(
    v.array(LocationGameIndexSchema),
    v.description('A list of game indices relevent to this location by generation.'),
    v.metadata({ readOnly: true }),
  ),
  areas: v.pipe(
    v.array(LocationAreaSummarySchema),
    v.description('Areas that can be found within this location.'),
    v.metadata({ readOnly: true }),
  ),
})

export type LocationDetail = v.InferOutput<typeof LocationDetailSchema>

export const MachineDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  item: v.pipe(
    ItemSummarySchema,
    v.description('The TM or HM item that corresponds to this machine.'),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group that this machine applies to.'),
  ),
  move: v.pipe(MoveSummarySchema, v.description('The move that is taught by this machine.')),
})

export type MachineDetail = v.InferOutput<typeof MachineDetailSchema>

export const MoveBattleStyleNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveBattleStyleName = v.InferOutput<typeof MoveBattleStyleNameSchema>

export const MoveBattleStyleDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(MoveBattleStyleNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveBattleStyleDetail = v.InferOutput<typeof MoveBattleStyleDetailSchema>

export const MoveBattleStyleSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveBattleStyleSummary = v.InferOutput<typeof MoveBattleStyleSummarySchema>

export const MoveEffectEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  short_effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(300)),
    v.description('The localized effect text in brief.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type MoveEffectEffectText = v.InferOutput<typeof MoveEffectEffectTextSchema>

export const MoveChangeSchema = v.object({
  accuracy: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('The percent value of how likely this move is to be successful.'),
    ),
  ),
  power: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(250))),
      v.description(
        'The base power before the listed version group, or null if power did not change.',
      ),
    ),
  ),
  pp: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40))),
      v.description('Power points. The number of times this move can be used.'),
    ),
  ),
  effect_chance: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The percent value of how likely it is this moves effect will take effect.'),
  ),
  effect_entries: v.pipe(
    v.array(MoveEffectEffectTextSchema),
    v.description('The effect of this move listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  type: v.pipe(
    v.union([TypeSummarySchema, v.null()]),
    v.description('The elemental type of this move.'),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which these move stat values were in effect.'),
  ),
})

export type MoveChange = v.InferOutput<typeof MoveChangeSchema>

export const MoveComboUsageSchema = v.object({
  use_before: v.pipe(
    v.nullable(v.array(MoveSummarySchema)),
    v.description('A list of moves to use before this move.'),
  ),
  use_after: v.pipe(
    v.nullable(v.array(MoveSummarySchema)),
    v.description('A list of moves to use after this move.'),
  ),
})

export type MoveComboUsage = v.InferOutput<typeof MoveComboUsageSchema>

export const MoveCombosSchema = v.object({
  normal: v.pipe(
    MoveComboUsageSchema,
    v.description(
      'A detail of moves this move can be used before or after, granting additional appeal points in contests.',
    ),
  ),
  super: v.pipe(
    MoveComboUsageSchema,
    v.description(
      'A detail of moves this move can be used before or after, granting additional appeal points in super contests.',
    ),
  ),
})

export type MoveCombos = v.InferOutput<typeof MoveCombosSchema>

export const MoveDamageClassDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveDamageClassDescription = v.InferOutput<typeof MoveDamageClassDescriptionSchema>

export const MoveDamageClassNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveDamageClassName = v.InferOutput<typeof MoveDamageClassNameSchema>

export const MoveDamageClassDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  descriptions: v.pipe(
    v.array(MoveDamageClassDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that fall into this damage class.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(MoveDamageClassNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveDamageClassDetail = v.InferOutput<typeof MoveDamageClassDetailSchema>

export const MoveDamageClassSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveDamageClassSummary = v.InferOutput<typeof MoveDamageClassSummarySchema>

export const MoveEffectChangeEffectTextSchema = v.object({
  effect: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(6000)),
    v.description('The localized effect text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this effect is in.')),
})

export type MoveEffectChangeEffectText = v.InferOutput<typeof MoveEffectChangeEffectTextSchema>

export const MoveEffectChangeSchema = v.object({
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which the previous effect of this ability originated.'),
  ),
  effect_entries: v.pipe(
    v.array(MoveEffectChangeEffectTextSchema),
    v.description('The previous effect of this ability listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveEffectChange = v.InferOutput<typeof MoveEffectChangeSchema>

export const MoveMetaAilmentSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveMetaAilmentSummary = v.InferOutput<typeof MoveMetaAilmentSummarySchema>

export const MoveMetaCategorySummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveMetaCategorySummary = v.InferOutput<typeof MoveMetaCategorySummarySchema>

export const MoveMetaSchema = v.object({
  ailment: v.pipe(
    MoveMetaAilmentSummarySchema,
    v.description('The status ailment this move inflicts on its target.'),
  ),
  category: v.pipe(
    MoveMetaCategorySummarySchema,
    v.description('The category of move this move falls under, e.g. damage or ailment.'),
  ),
  min_hits: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(6))),
      v.description(
        'The minimum number of times this move hits. Null if it always only hits once.',
      ),
    ),
  ),
  max_hits: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(10))),
      v.description(
        'The maximum number of times this move hits. Null if it always only hits once.',
      ),
    ),
  ),
  min_turns: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(15))),
      v.description(
        'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
      ),
    ),
  ),
  max_turns: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(2), v.maxValue(15))),
      v.description(
        'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
      ),
    ),
  ),
  drain: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-100), v.maxValue(100))),
      v.description(
        'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
      ),
    ),
  ),
  healing: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-100), v.maxValue(100))),
      v.description(
        "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
      ),
    ),
  ),
  crit_rate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(8))),
      v.description('Critical hit rate bonus.'),
    ),
  ),
  ailment_chance: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('The likelihood this attack will cause an ailment.'),
    ),
  ),
  flinch_chance: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('The likelihood this attack will cause the target Pokémon to flinch.'),
    ),
  ),
  stat_chance: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('The likelihood this attack will cause a stat change in the target Pokémon.'),
    ),
  ),
})

export type MoveMeta = v.InferOutput<typeof MoveMetaSchema>

export const MoveNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveName = v.InferOutput<typeof MoveNameSchema>

export const MoveMetaStatChangeSchema = v.object({
  change: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-6), v.maxValue(6)),
    v.description('The amount of change.'),
  ),
  stat: v.pipe(StatSummarySchema, v.description('The stat being affected.')),
})

export type MoveMetaStatChange = v.InferOutput<typeof MoveMetaStatChangeSchema>

export const SuperContestEffectSummarySchema = v.object({
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type SuperContestEffectSummary = v.InferOutput<typeof SuperContestEffectSummarySchema>

export const MoveTargetSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveTargetSummary = v.InferOutput<typeof MoveTargetSummarySchema>

export const MoveFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.string(),
    v.description('The localized flavor text for an api resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group that uses this flavor text.'),
  ),
})

export type MoveFlavorText = v.InferOutput<typeof MoveFlavorTextSchema>

export const MoveDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  accuracy: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
      v.description('The percent value of how likely this move is to be successful.'),
    ),
  ),
  effect_chance: v.pipe(
    v.nullable(v.pipe(v.number(), v.integer())),
    v.description('The percent value of how likely it is this moves effect will happen.'),
  ),
  pp: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(40))),
      v.description('Power points. The number of times this move can be used.'),
    ),
  ),
  priority: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-8), v.maxValue(8))),
      v.description(
        'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
      ),
    ),
  ),
  power: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The base power of this move, or null if it has no fixed base power.'),
    ),
  ),
  contest_combos: v.pipe(
    v.union([MoveCombosSchema, v.null()]),
    v.description('A detail of normal and super contest combos that require this move.'),
    v.metadata({ readOnly: true }),
  ),
  contest_type: v.pipe(
    v.union([ContestTypeSummarySchema, v.null()]),
    v.description('The type of appeal this move gives a Pokémon when used in a contest.'),
  ),
  contest_effect: v.pipe(
    v.union([ContestEffectSummarySchema, v.null()]),
    v.description('The effect the move has when used in a contest.'),
  ),
  damage_class: v.pipe(
    MoveDamageClassSummarySchema,
    v.description('The type of damage the move inflicts on the target, e.g. physical.'),
  ),
  effect_entries: v.pipe(
    v.array(MoveEffectEffectTextSchema),
    v.description('The effect of this move listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  effect_changes: v.pipe(
    v.array(MoveEffectChangeSchema),
    v.description(
      'The list of previous effects this move has had across version groups of the games.',
    ),
    v.metadata({ readOnly: true }),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation in which this move was introduced.'),
  ),
  meta: v.pipe(
    v.union([MoveMetaSchema, v.null()]),
    v.description('Metadata about this move'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(MoveNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  past_values: v.pipe(
    v.array(MoveChangeSchema),
    v.description('A list of move resource value changes across version groups of the game.'),
    v.metadata({ readOnly: true }),
  ),
  stat_changes: v.pipe(
    v.array(MoveMetaStatChangeSchema),
    v.description('A list of stats this moves effects and how much it effects them.'),
    v.metadata({ readOnly: true }),
  ),
  super_contest_effect: v.pipe(
    v.union([SuperContestEffectSummarySchema, v.null()]),
    v.description('The effect the move has when used in a super contest.'),
  ),
  target: v.pipe(
    MoveTargetSummarySchema,
    v.description('The type of target that will receive the effects of the attack.'),
  ),
  type: v.pipe(TypeSummarySchema, v.description('The elemental type of this move.')),
  machines: v.pipe(
    v.array(ItemMachineSchema),
    v.description('A list of the machines that teach this move.'),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(MoveFlavorTextSchema),
    v.description('The flavor text of this move listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  learned_by_pokemon: v.pipe(
    v.array(PokemonSummarySchema),
    v.description('List of Pokemon that can learn the move'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveDetail = v.InferOutput<typeof MoveDetailSchema>

export const MoveLearnMethodDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveLearnMethodDescription = v.InferOutput<typeof MoveLearnMethodDescriptionSchema>

export const MoveLearnMethodNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveLearnMethodName = v.InferOutput<typeof MoveLearnMethodNameSchema>

export const MoveLearnMethodDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(MoveLearnMethodNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  descriptions: v.pipe(
    v.array(MoveLearnMethodDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  version_groups: v.pipe(
    v.array(VersionGroupSummarySchema),
    v.description('A list of version groups where moves can be learned through this method.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveLearnMethodDetail = v.InferOutput<typeof MoveLearnMethodDetailSchema>

export const MoveLearnMethodSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveLearnMethodSummary = v.InferOutput<typeof MoveLearnMethodSummarySchema>

export const MoveMetaAilmentNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveMetaAilmentName = v.InferOutput<typeof MoveMetaAilmentNameSchema>

export const MoveMetaAilmentDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that cause this ailment.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(MoveMetaAilmentNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveMetaAilmentDetail = v.InferOutput<typeof MoveMetaAilmentDetailSchema>

export const MoveMetaCategoryDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveMetaCategoryDescription = v.InferOutput<typeof MoveMetaCategoryDescriptionSchema>

export const MoveMetaCategoryDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  descriptions: v.pipe(
    v.array(MoveMetaCategoryDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that fall into this category.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveMetaCategoryDetail = v.InferOutput<typeof MoveMetaCategoryDetailSchema>

export const MoveStatChangeSchema = v.object({
  change: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-6), v.maxValue(6)),
    v.description('The maximum amount of change to the referenced stat.'),
  ),
  move: v.pipe(MoveSummarySchema, v.description('The move causing the change.')),
})

export type MoveStatChange = v.InferOutput<typeof MoveStatChangeSchema>

export const MoveTargetDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveTargetDescription = v.InferOutput<typeof MoveTargetDescriptionSchema>

export const MoveTargetNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type MoveTargetName = v.InferOutput<typeof MoveTargetNameSchema>

export const MoveTargetDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  descriptions: v.pipe(
    v.array(MoveTargetDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that that are directed at this target.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(MoveTargetNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type MoveTargetDetail = v.InferOutput<typeof MoveTargetDetailSchema>

export const NatureBattleStylePreferenceSchema = v.object({
  low_hp_preference: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
    v.description('Chance of using the move, in percent, if HP is under one half.'),
  ),
  high_hp_preference: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
    v.description('Chance of using the move, in percent, if HP is over one half.'),
  ),
  move_battle_style: v.pipe(MoveBattleStyleSummarySchema, v.description('The move battle style.')),
})

export type NatureBattleStylePreference = v.InferOutput<typeof NatureBattleStylePreferenceSchema>

export const PokeathlonStatSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokeathlonStatSummary = v.InferOutput<typeof PokeathlonStatSummarySchema>

export const NaturePokeathlonStatSchema = v.object({
  max_change: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2), v.maxValue(2)),
    v.description('The amount of change.'),
  ),
  pokeathlon_stat: v.pipe(PokeathlonStatSummarySchema, v.description('The stat being affected.')),
})

export type NaturePokeathlonStat = v.InferOutput<typeof NaturePokeathlonStatSchema>

export const NatureNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type NatureName = v.InferOutput<typeof NatureNameSchema>

export const NatureDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  decreased_stat: v.pipe(
    v.union([StatSummarySchema, v.null()]),
    v.description('The stat decreased by 10% in Pokémon with this nature.'),
  ),
  increased_stat: v.pipe(
    v.union([StatSummarySchema, v.null()]),
    v.description('The stat increased by 10% in Pokémon with this nature.'),
  ),
  likes_flavor: v.pipe(
    v.union([BerryFlavorSummarySchema, v.null()]),
    v.description('The flavor liked by Pokémon with this nature.'),
  ),
  hates_flavor: v.pipe(
    v.union([BerryFlavorSummarySchema, v.null()]),
    v.description('The flavor hated by Pokémon with this nature.'),
  ),
  pokeathlon_stat_changes: v.pipe(
    v.array(NaturePokeathlonStatSchema),
    v.description('A list of Pokéathlon stats this nature effects and how much it effects them.'),
    v.metadata({ readOnly: true }),
  ),
  move_battle_style_preferences: v.pipe(
    v.array(NatureBattleStylePreferenceSchema),
    v.description(
      'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
    ),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(NatureNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type NatureDetail = v.InferOutput<typeof NatureDetailSchema>

export const PaginatedAbilitySummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/ability/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/ability/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(AbilitySummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedAbilitySummaryList = v.InferOutput<typeof PaginatedAbilitySummaryListSchema>

export const PaginatedBerryFirmnessSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(BerryFirmnessSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedBerryFirmnessSummaryList = v.InferOutput<
  typeof PaginatedBerryFirmnessSummaryListSchema
>

export const PaginatedBerryFlavorSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(BerryFlavorSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedBerryFlavorSummaryList = v.InferOutput<
  typeof PaginatedBerryFlavorSummaryListSchema
>

export const PaginatedBerrySummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/berry/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(BerrySummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedBerrySummaryList = v.InferOutput<typeof PaginatedBerrySummaryListSchema>

export const PaginatedCharacteristicSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/characteristic/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/characteristic/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(CharacteristicSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedCharacteristicSummaryList = v.InferOutput<
  typeof PaginatedCharacteristicSummaryListSchema
>

export const PaginatedContestEffectSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ContestEffectSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedContestEffectSummaryList = v.InferOutput<
  typeof PaginatedContestEffectSummaryListSchema
>

export const PaginatedContestTypeSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/contest-type/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/contest-type/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ContestTypeSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedContestTypeSummaryList = v.InferOutput<
  typeof PaginatedContestTypeSummaryListSchema
>

export const PaginatedCurrencySummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/currency/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/currency/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(CurrencySummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedCurrencySummaryList = v.InferOutput<typeof PaginatedCurrencySummaryListSchema>

export const PaginatedEggGroupSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/egg-group/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/egg-group/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(EggGroupSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEggGroupSummaryList = v.InferOutput<typeof PaginatedEggGroupSummaryListSchema>

export const PaginatedEncounterConditionSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=40&limit=20'],
      }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=0&limit=20'],
      }),
    ),
  ),
  results: v.pipe(
    v.array(EncounterConditionSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEncounterConditionSummaryList = v.InferOutput<
  typeof PaginatedEncounterConditionSummaryListSchema
>

export const PaginatedEncounterConditionValueSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=40&limit=20'],
      }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=0&limit=20'],
      }),
    ),
  ),
  results: v.pipe(
    v.array(EncounterConditionValueSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEncounterConditionValueSummaryList = v.InferOutput<
  typeof PaginatedEncounterConditionValueSummaryListSchema
>

export const PaginatedEncounterMethodSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(EncounterMethodSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEncounterMethodSummaryList = v.InferOutput<
  typeof PaginatedEncounterMethodSummaryListSchema
>

export const PaginatedEvolutionChainSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(EvolutionChainSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEvolutionChainSummaryList = v.InferOutput<
  typeof PaginatedEvolutionChainSummaryListSchema
>

export const PaginatedEvolutionTriggerSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(EvolutionTriggerSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEvolutionTriggerSummaryList = v.InferOutput<
  typeof PaginatedEvolutionTriggerSummaryListSchema
>

export const PaginatedEvolutionVariableSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=40&limit=20'],
      }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(EvolutionVariableSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedEvolutionVariableSummaryList = v.InferOutput<
  typeof PaginatedEvolutionVariableSummaryListSchema
>

export const PaginatedGenderSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/gender/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/gender/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(GenderSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedGenderSummaryList = v.InferOutput<typeof PaginatedGenderSummaryListSchema>

export const PaginatedGenerationSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/generation/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/generation/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(GenerationSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedGenerationSummaryList = v.InferOutput<
  typeof PaginatedGenerationSummaryListSchema
>

export const PaginatedGrowthRateSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(GrowthRateSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedGrowthRateSummaryList = v.InferOutput<
  typeof PaginatedGrowthRateSummaryListSchema
>

export const PaginatedItemAttributeSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ItemAttributeSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedItemAttributeSummaryList = v.InferOutput<
  typeof PaginatedItemAttributeSummaryListSchema
>

export const PaginatedItemCategorySummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-category/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-category/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ItemCategorySummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedItemCategorySummaryList = v.InferOutput<
  typeof PaginatedItemCategorySummaryListSchema
>

export const PaginatedItemFlingEffectSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ItemFlingEffectSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedItemFlingEffectSummaryList = v.InferOutput<
  typeof PaginatedItemFlingEffectSummaryListSchema
>

export const PaginatedItemPocketSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ItemPocketSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedItemPocketSummaryList = v.InferOutput<
  typeof PaginatedItemPocketSummaryListSchema
>

export const PaginatedItemSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/item/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(ItemSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedItemSummaryList = v.InferOutput<typeof PaginatedItemSummaryListSchema>

export const PaginatedLanguageSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/language/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/language/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(LanguageSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedLanguageSummaryList = v.InferOutput<typeof PaginatedLanguageSummaryListSchema>

export const PaginatedLocationAreaSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/location-area/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/location-area/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(LocationAreaSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedLocationAreaSummaryList = v.InferOutput<
  typeof PaginatedLocationAreaSummaryListSchema
>

export const PaginatedLocationSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/location/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/location/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(LocationSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedLocationSummaryList = v.InferOutput<typeof PaginatedLocationSummaryListSchema>

export const PaginatedMachineSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/machine/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/machine/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MachineSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMachineSummaryList = v.InferOutput<typeof PaginatedMachineSummaryListSchema>

export const PaginatedMoveBattleStyleSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveBattleStyleSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveBattleStyleSummaryList = v.InferOutput<
  typeof PaginatedMoveBattleStyleSummaryListSchema
>

export const PaginatedMoveDamageClassSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveDamageClassSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveDamageClassSummaryList = v.InferOutput<
  typeof PaginatedMoveDamageClassSummaryListSchema
>

export const PaginatedMoveLearnMethodSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveLearnMethodSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveLearnMethodSummaryList = v.InferOutput<
  typeof PaginatedMoveLearnMethodSummaryListSchema
>

export const PaginatedMoveMetaAilmentSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveMetaAilmentSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveMetaAilmentSummaryList = v.InferOutput<
  typeof PaginatedMoveMetaAilmentSummaryListSchema
>

export const PaginatedMoveMetaCategorySummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-category/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-category/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveMetaCategorySummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveMetaCategorySummaryList = v.InferOutput<
  typeof PaginatedMoveMetaCategorySummaryListSchema
>

export const PaginatedMoveSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveSummaryList = v.InferOutput<typeof PaginatedMoveSummaryListSchema>

export const PaginatedMoveTargetSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-target/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/move-target/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(MoveTargetSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedMoveTargetSummaryList = v.InferOutput<
  typeof PaginatedMoveTargetSummaryListSchema
>

export const PaginatedNatureSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/nature/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/nature/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(NatureSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedNatureSummaryList = v.InferOutput<typeof PaginatedNatureSummaryListSchema>

export const PalParkAreaSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PalParkAreaSummary = v.InferOutput<typeof PalParkAreaSummarySchema>

export const PaginatedPalParkAreaSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PalParkAreaSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPalParkAreaSummaryList = v.InferOutput<
  typeof PaginatedPalParkAreaSummaryListSchema
>

export const PaginatedPokeathlonStatSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokeathlonStatSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokeathlonStatSummaryList = v.InferOutput<
  typeof PaginatedPokeathlonStatSummaryListSchema
>

export const PokedexSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokedexSummary = v.InferOutput<typeof PokedexSummarySchema>

export const PaginatedPokedexSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokedex/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokedex/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokedexSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokedexSummaryList = v.InferOutput<typeof PaginatedPokedexSummaryListSchema>

export const PokemonColorSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonColorSummary = v.InferOutput<typeof PokemonColorSummarySchema>

export const PaginatedPokemonColorSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonColorSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonColorSummaryList = v.InferOutput<
  typeof PaginatedPokemonColorSummaryListSchema
>

export const PaginatedPokemonFormSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonFormSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonFormSummaryList = v.InferOutput<
  typeof PaginatedPokemonFormSummaryListSchema
>

export const PokemonHabitatSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonHabitatSummary = v.InferOutput<typeof PokemonHabitatSummarySchema>

export const PaginatedPokemonHabitatSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonHabitatSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonHabitatSummaryList = v.InferOutput<
  typeof PaginatedPokemonHabitatSummaryListSchema
>

export const PokemonShapeSummarySchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name of the referenced resource.'),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description('The URL of the referenced resource.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonShapeSummary = v.InferOutput<typeof PokemonShapeSummarySchema>

export const PaginatedPokemonShapeSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonShapeSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonShapeSummaryList = v.InferOutput<
  typeof PaginatedPokemonShapeSummaryListSchema
>

export const PaginatedPokemonSpeciesSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonSpeciesSummaryList = v.InferOutput<
  typeof PaginatedPokemonSpeciesSummaryListSchema
>

export const PaginatedPokemonSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/pokemon/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(PokemonSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedPokemonSummaryList = v.InferOutput<typeof PaginatedPokemonSummaryListSchema>

export const PaginatedRegionSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/region/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/region/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(RegionSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedRegionSummaryList = v.InferOutput<typeof PaginatedRegionSummaryListSchema>

export const PaginatedStatSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/stat/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/stat/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(StatSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedStatSummaryList = v.InferOutput<typeof PaginatedStatSummaryListSchema>

export const PaginatedSuperContestEffectSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=40&limit=20'],
      }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({
        examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=0&limit=20'],
      }),
    ),
  ),
  results: v.pipe(
    v.array(SuperContestEffectSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedSuperContestEffectSummaryList = v.InferOutput<
  typeof PaginatedSuperContestEffectSummaryListSchema
>

export const PaginatedTypeSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/type/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/type/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedTypeSummaryList = v.InferOutput<typeof PaginatedTypeSummaryListSchema>

export const PaginatedVersionGroupSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/version-group/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/version-group/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(VersionGroupSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedVersionGroupSummaryList = v.InferOutput<
  typeof PaginatedVersionGroupSummaryListSchema
>

export const PaginatedVersionSummaryListSchema = v.object({
  count: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total number of resources available from this API.'),
    v.metadata({ examples: [100] }),
  ),
  next: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description('The URL for the next page in the list, or null if there is no next page.'),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/version/?offset=40&limit=20'] }),
    ),
  ),
  previous: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.url())),
      v.description(
        'The URL for the previous page in the list, or null if there is no previous page.',
      ),
      v.metadata({ examples: ['https://pokeapi.co/api/v2/version/?offset=0&limit=20'] }),
    ),
  ),
  results: v.pipe(
    v.array(VersionSummarySchema),
    v.description('A list of API resources on this page.'),
  ),
})

export type PaginatedVersionSummaryList = v.InferOutput<typeof PaginatedVersionSummaryListSchema>

export const PalParkAreaNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PalParkAreaName = v.InferOutput<typeof PalParkAreaNameSchema>

export const PalParkEncounterSchema = v.object({
  base_score: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'The base score given to the player when this Pokémon is caught during a pal park run.',
      ),
    ),
  ),
  rate: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('The base rate for encountering this Pokémon in this pal park area.'),
  ),
  pokemon_species: v.pipe(
    PokemonSpeciesSummarySchema,
    v.description('The Pokémon species being encountered.'),
  ),
})

export type PalParkEncounter = v.InferOutput<typeof PalParkEncounterSchema>

export const PalParkAreaDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(PalParkAreaNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_encounters: v.pipe(
    v.array(PalParkEncounterSchema),
    v.description('A list of Pokémon encountered in thi pal park area along with details.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PalParkAreaDetail = v.InferOutput<typeof PalParkAreaDetailSchema>

export const PokeapiMetaResponseSchema = v.object({
  deploy_date: v.pipe(
    v.nullable(v.string()),
    v.description('The deployment time as a Unix timestamp string.'),
  ),
  hash: v.pipe(
    v.nullable(v.string()),
    v.description('The source commit hash used for this deployment.'),
  ),
  tag: v.pipe(
    v.nullable(v.string()),
    v.description('The deployment tag, or null if the deployment has no tag.'),
  ),
})

export type PokeapiMetaResponse = v.InferOutput<typeof PokeapiMetaResponseSchema>

export const PokeathlonStatAffectingNatureSchema = v.object({
  max_change: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(-2), v.maxValue(2)),
    v.description('The maximum amount of change to the referenced Pokéathlon stat.'),
  ),
  nature: v.pipe(NatureSummarySchema, v.description('The nature causing the change.')),
})

export type PokeathlonStatAffectingNature = v.InferOutput<
  typeof PokeathlonStatAffectingNatureSchema
>

export const PokeathlonStatAffectingNaturesSchema = v.object({
  increase: v.pipe(
    v.array(PokeathlonStatAffectingNatureSchema),
    v.description('A list of natures and how they change the referenced Pokéathlon stat.'),
  ),
  decrease: v.pipe(
    v.array(PokeathlonStatAffectingNatureSchema),
    v.description('A list of natures and how they change the referenced Pokéathlon stat.'),
  ),
})

export type PokeathlonStatAffectingNatures = v.InferOutput<
  typeof PokeathlonStatAffectingNaturesSchema
>

export const PokeathlonStatNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokeathlonStatName = v.InferOutput<typeof PokeathlonStatNameSchema>

export const PokeathlonStatDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  affecting_natures: v.pipe(
    PokeathlonStatAffectingNaturesSchema,
    v.description(
      'A detail of natures which affect this Pokéathlon stat positively or negatively.',
    ),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(PokeathlonStatNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokeathlonStatDetail = v.InferOutput<typeof PokeathlonStatDetailSchema>

export const PokedexDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokedexDescription = v.InferOutput<typeof PokedexDescriptionSchema>

export const PokedexNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokedexName = v.InferOutput<typeof PokedexNameSchema>

export const PokemonDexNumberSchema = v.object({
  entry_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The index of this Pokémon species entry within the Pokédex.'),
  ),
  pokemon_species: v.pipe(
    PokemonSpeciesSummarySchema,
    v.description('The Pokémon species being encountered.'),
  ),
})

export type PokemonDexNumber = v.InferOutput<typeof PokemonDexNumberSchema>

export const PokedexDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  is_main_series: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether or not this Pokédex originated in the main series of the video games.',
      ),
    ),
  ),
  descriptions: v.pipe(
    v.array(PokedexDescriptionSchema),
    v.description('The description of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(PokedexNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_entries: v.pipe(
    v.array(PokemonDexNumberSchema),
    v.description('A list of Pokémon catalogued in this Pokédex and their indexes.'),
    v.metadata({ readOnly: true }),
  ),
  region: v.pipe(
    v.union([RegionSummarySchema, v.null()]),
    v.description('The region this Pokédex catalogues Pokémon for.'),
  ),
  version_groups: v.pipe(
    v.array(VersionGroupSummarySchema),
    v.description('A list of version groups this Pokédex is relevant to.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokedexDetail = v.InferOutput<typeof PokedexDetailSchema>

export const PokemonAbilitySchema = v.object({
  is_hidden: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this is a hidden ability.')),
  ),
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
    v.description('The slot this ability occupies in this Pokémon species.'),
  ),
  ability: v.pipe(AbilitySummarySchema, v.description('The ability the Pokémon may have.')),
})

export type PokemonAbility = v.InferOutput<typeof PokemonAbilitySchema>

export const PokemonAbilityPastSchema = v.object({
  is_hidden: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this is a hidden ability.')),
  ),
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(3)),
    v.description('The slot this ability occupies in this Pokémon species.'),
  ),
  ability: v.pipe(
    v.union([AbilitySummarySchema, v.null()]),
    v.description('The ability the Pokémon may have.'),
  ),
})

export type PokemonAbilityPast = v.InferOutput<typeof PokemonAbilityPastSchema>

export const PokemonColorNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonColorName = v.InferOutput<typeof PokemonColorNameSchema>

export const PokemonColorDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(PokemonColorNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of the Pokémon species that have this color.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonColorDetail = v.InferOutput<typeof PokemonColorDetailSchema>

export const PokemonCriesSchema = v.object({
  latest: v.pipe(
    v.nullable(v.string()),
    v.description("The latest depiction of this Pokémon's cry."),
  ),
  legacy: v.pipe(
    v.nullable(v.string()),
    v.description("The legacy depiction of this Pokémon's cry."),
  ),
})

export type PokemonCries = v.InferOutput<typeof PokemonCriesSchema>

export const PokemonPastAbilitySchema = v.object({
  abilities: v.pipe(
    v.array(PokemonAbilityPastSchema),
    v.description(
      'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
    ),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The last generation in which the referenced pokémon had the listed abilities.'),
  ),
})

export type PokemonPastAbility = v.InferOutput<typeof PokemonPastAbilitySchema>

export const PokemonGameIndexSchema = v.object({
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The internal id of an API resource within game data.'),
  ),
  version: v.pipe(VersionSummarySchema, v.description('The version relevent to this game index.')),
})

export type PokemonGameIndex = v.InferOutput<typeof PokemonGameIndexSchema>

export const PokemonHeldItemSummarySchema = v.object({
  item: v.pipe(ItemSummarySchema, v.description('The item the referenced Pokémon holds.')),
  version_details: v.pipe(
    v.array(PokemonHeldItemVersionSchema),
    v.description('The details of the different versions in which the item is held.'),
  ),
})

export type PokemonHeldItemSummary = v.InferOutput<typeof PokemonHeldItemSummarySchema>

export const PokemonMoveVersionGroupSchema = v.object({
  level_learned_at: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The minimum level to learn the move.'),
  ),
  move_learn_method: v.pipe(
    MoveLearnMethodSummarySchema,
    v.description('The method by which the move is learned.'),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group in which the move is learned.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
      ),
    ),
  ),
  enhancement_level: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
      ),
    ),
  ),
})

export type PokemonMoveVersionGroup = v.InferOutput<typeof PokemonMoveVersionGroupSchema>

export const PokemonMoveSchema = v.object({
  move: v.pipe(MoveSummarySchema, v.description('The move the Pokémon can learn.')),
  version_group_details: v.pipe(
    v.array(PokemonMoveVersionGroupSchema),
    v.description('The details of the version in which the Pokémon can learn the move.'),
  ),
})

export type PokemonMove = v.InferOutput<typeof PokemonMoveSchema>

export const PokemonSpritesOtherDreamWorldSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The URL of the default Pokémon Dream World front image, or null if unavailable.',
    ),
  ),
  front_female: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the female Pokémon Dream World front image, or null if unavailable.'),
  ),
})

export type PokemonSpritesOtherDreamWorld = v.InferOutput<
  typeof PokemonSpritesOtherDreamWorldSchema
>

export const PokemonSpritesOtherHomeSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the default Pokémon HOME front image, or null if unavailable.'),
  ),
  front_female: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the female Pokémon HOME front image, or null if unavailable.'),
  ),
  front_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the shiny Pokémon HOME front image, or null if unavailable.'),
  ),
  front_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the shiny female Pokémon HOME front image, or null if unavailable.'),
  ),
})

export type PokemonSpritesOtherHome = v.InferOutput<typeof PokemonSpritesOtherHomeSchema>

export const PokemonSpritesOtherShowdownSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the default Pokémon Showdown front image, or null if unavailable.'),
  ),
  front_female: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the female Pokémon Showdown front image, or null if unavailable.'),
  ),
  front_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the shiny Pokémon Showdown front image, or null if unavailable.'),
  ),
  front_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
    ),
  ),
  back_default: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the default Pokémon Showdown back image, or null if unavailable.'),
  ),
  back_female: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the female Pokémon Showdown back image, or null if unavailable.'),
  ),
  back_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the shiny Pokémon Showdown back image, or null if unavailable.'),
  ),
  back_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description(
      'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
    ),
  ),
})

export type PokemonSpritesOtherShowdown = v.InferOutput<typeof PokemonSpritesOtherShowdownSchema>

export const PokemonSpritesOtherOfficialArtworkSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the default front official artwork, or null if unavailable.'),
  ),
  front_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The URL of the shiny front official artwork, or null if unavailable.'),
  ),
  versions: v.optional(
    v.pipe(
      v.record(v.string(), v.record(v.string(), v.any())),
      v.description(
        'Additional official artwork grouped by version. Available keys vary by resource.',
      ),
    ),
  ),
})

export type PokemonSpritesOtherOfficialArtwork = v.InferOutput<
  typeof PokemonSpritesOtherOfficialArtworkSchema
>

export const PokemonSpritesOtherSchema = v.partial(
  v.object({
    dream_world: v.pipe(
      PokemonSpritesOtherDreamWorldSchema,
      v.description('Pokémon Dream World artwork URLs.'),
    ),
    home: v.pipe(PokemonSpritesOtherHomeSchema, v.description('Pokémon HOME sprite URLs.')),
    showdown: v.pipe(
      PokemonSpritesOtherShowdownSchema,
      v.description('Pokémon Showdown sprite URLs.'),
    ),
    'official-artwork': v.pipe(
      PokemonSpritesOtherOfficialArtworkSchema,
      v.description(
        'Official Pokémon artwork URLs, including shiny artwork and version-specific variants.',
      ),
    ),
  }),
)

export type PokemonSpritesOther = v.InferOutput<typeof PokemonSpritesOtherSchema>

export const PokemonSpritesSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description('The default depiction of this Pokémon from the front in battle.'),
  ),
  front_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny depiction of this Pokémon from the front in battle.'),
  ),
  front_female: v.pipe(
    v.nullable(v.string()),
    v.description('The female depiction of this Pokémon from the front in battle.'),
  ),
  front_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny female depiction of this Pokémon from the front in battle.'),
  ),
  back_default: v.pipe(
    v.nullable(v.string()),
    v.description('The default depiction of this Pokémon from the back in battle.'),
  ),
  back_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny depiction of this Pokémon from the back in battle.'),
  ),
  back_female: v.pipe(
    v.nullable(v.string()),
    v.description('The female depiction of this Pokémon from the back in battle.'),
  ),
  back_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny female depiction of this Pokémon from the back in battle.'),
  ),
  other: v.optional(
    v.pipe(
      PokemonSpritesOtherSchema,
      v.description(
        'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
      ),
    ),
  ),
  versions: v.optional(
    v.pipe(
      v.record(v.string(), v.record(v.string(), v.any())),
      v.description('Sprites grouped by generation and game. Available keys vary by resource.'),
    ),
  ),
})

export type PokemonSprites = v.InferOutput<typeof PokemonSpritesSchema>

export const PokemonStatSchema = v.object({
  base_stat: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(255)),
    v.description('The base value of the stat.'),
  ),
  effort: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
    v.description('The effort points (EV) the Pokémon has in the stat.'),
  ),
  stat: v.pipe(StatSummarySchema, v.description('The stat the Pokémon has.')),
})

export type PokemonStat = v.InferOutput<typeof PokemonStatSchema>

export const PokemonPastStatSchema = v.object({
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The last generation in which the referenced pokémon had the listed stats.'),
  ),
  stats: v.pipe(
    v.array(PokemonStatSchema),
    v.description('The stat the Pokémon had up to and including the listed generation.'),
  ),
})

export type PokemonPastStat = v.InferOutput<typeof PokemonPastStatSchema>

export const PokemonTypeSchema = v.object({
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
    v.description("The order the Pokémon's types are listed in."),
  ),
  type: v.pipe(TypeSummarySchema, v.description('The type the referenced Pokémon has.')),
})

export type PokemonType = v.InferOutput<typeof PokemonTypeSchema>

export const PokemonPastTypeSchema = v.object({
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The last generation in which the referenced pokémon had the listed types.'),
  ),
  types: v.pipe(
    v.array(PokemonTypeSchema),
    v.description(
      'The types the referenced pokémon had up to and including the listed generation.',
    ),
  ),
})

export type PokemonPastType = v.InferOutput<typeof PokemonPastTypeSchema>

export const PokemonDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  base_experience: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The base experience gained for defeating this Pokémon.'),
    ),
  ),
  height: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The height of this Pokémon in decimetres.'),
    ),
  ),
  is_default: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Set for exactly one Pokémon used as the default for each species.'),
    ),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(32767))),
      v.description(
        'Order for sorting. Almost national order, except families are grouped together.',
      ),
    ),
  ),
  weight: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description('The weight of this Pokémon in hectograms.'),
    ),
  ),
  abilities: v.pipe(
    v.array(PokemonAbilitySchema),
    v.description('A list of abilities this Pokémon could potentially have.'),
    v.metadata({ readOnly: true }),
  ),
  past_abilities: v.pipe(
    v.array(PokemonPastAbilitySchema),
    v.description('A list of details showing abilities this pokémon had in previous generations'),
    v.metadata({ readOnly: true }),
  ),
  forms: v.pipe(
    v.array(PokemonFormSummarySchema),
    v.description('A list of forms this Pokémon can take on.'),
    v.metadata({ readOnly: true }),
  ),
  game_indices: v.pipe(
    v.array(PokemonGameIndexSchema),
    v.description('A list of game indices relevent to Pokémon item by generation.'),
    v.metadata({ readOnly: true }),
  ),
  held_items: v.pipe(
    v.array(PokemonHeldItemSummarySchema),
    v.description('A list of items this Pokémon may be holding when encountered.'),
    v.metadata({ readOnly: true }),
  ),
  location_area_encounters: v.pipe(
    v.string(),
    v.description(
      'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
    ),
    v.metadata({ readOnly: true }),
  ),
  moves: v.pipe(
    v.array(PokemonMoveSchema),
    v.description(
      'A list of moves along with learn methods and level details pertaining to specific version groups.',
    ),
    v.metadata({ readOnly: true }),
  ),
  species: v.pipe(
    PokemonSpeciesSummarySchema,
    v.description('The species this Pokémon belongs to.'),
  ),
  sprites: v.pipe(
    PokemonSpritesSchema,
    v.description(
      "A set of sprites used to depict this Pokémon in the game. A visual representation of the various sprites can be found at <a href='https://github.com/PokeAPI/sprites#sprites'>PokeAPI/sprites</a>",
    ),
    v.metadata({ readOnly: true }),
  ),
  cries: v.pipe(
    PokemonCriesSchema,
    v.description(
      "A set of cries used to depict this Pokémon in the game. A visual representation of the various cries can be found at <a href='https://github.com/PokeAPI/cries#cries'>PokeAPI/cries</a>",
    ),
    v.metadata({ readOnly: true }),
  ),
  stats: v.pipe(
    v.array(PokemonStatSchema),
    v.description('A list of base stat values for this Pokémon.'),
    v.metadata({ readOnly: true }),
  ),
  past_stats: v.pipe(
    v.array(PokemonPastStatSchema),
    v.description('A list of details showing stats this pokémon had in previous generations'),
    v.metadata({ readOnly: true }),
  ),
  types: v.pipe(
    v.array(PokemonTypeSchema),
    v.description('A list of details showing types this Pokémon has.'),
    v.metadata({ readOnly: true }),
  ),
  past_types: v.pipe(
    v.array(PokemonPastTypeSchema),
    v.description('A list of details showing types this pokémon had in previous generations'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonDetail = v.InferOutput<typeof PokemonDetailSchema>

export const PokemonDexEntrySchema = v.object({
  entry_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The index number within the Pokédex.'),
  ),
  pokedex: v.pipe(
    PokedexSummarySchema,
    v.description('The Pokédex the referenced Pokémon species can be found in.'),
  ),
})

export type PokemonDexEntry = v.InferOutput<typeof PokemonDexEntrySchema>

export const PokemonEncounterDetailResponseSchema = v.object({
  chance: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Percent chance that this encounter will occur.'),
  ),
  condition_values: v.pipe(
    v.array(EncounterConditionValueSummarySchema),
    v.description('A list of condition values that must be in effect for this encounter to occur.'),
  ),
  max_level: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The highest level the Pokémon could be encountered at.'),
  ),
  method: v.pipe(
    EncounterMethodSummarySchema,
    v.description('The method by which this encounter happens.'),
  ),
  min_level: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The lowest level the Pokémon could be encountered at.'),
  ),
})

export type PokemonEncounterDetailResponse = v.InferOutput<
  typeof PokemonEncounterDetailResponseSchema
>

export const PokemonEncounterVersionDetailResponseSchema = v.object({
  version: v.pipe(
    VersionSummarySchema,
    v.description('The game version this encounter happens in.'),
  ),
  max_chance: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The total percentage of all encounter potential.'),
  ),
  encounter_details: v.pipe(
    v.array(PokemonEncounterDetailResponseSchema),
    v.description('A list of encounters and their specifics.'),
  ),
})

export type PokemonEncounterVersionDetailResponse = v.InferOutput<
  typeof PokemonEncounterVersionDetailResponseSchema
>

export const PokemonEncounterResponseSchema = v.object({
  location_area: v.pipe(
    LocationAreaSummarySchema,
    v.description('The location area the referenced Pokémon can be encountered in.'),
  ),
  version_details: v.pipe(
    v.array(PokemonEncounterVersionDetailResponseSchema),
    v.description(
      'A list of versions and encounters with the referenced Pokémon that might happen.',
    ),
  ),
})

export type PokemonEncounterResponse = v.InferOutput<typeof PokemonEncounterResponseSchema>

export const PokemonFormSpritesSchema = v.object({
  front_default: v.pipe(
    v.nullable(v.string()),
    v.description('The default depiction of this Pokémon from the front in battle.'),
  ),
  front_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny depiction of this Pokémon from the front in battle.'),
  ),
  front_female: v.pipe(
    v.nullable(v.string()),
    v.description('The female depiction of this Pokémon from the front in battle.'),
  ),
  front_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny female depiction of this Pokémon from the front in battle.'),
  ),
  back_default: v.pipe(
    v.nullable(v.string()),
    v.description('The default depiction of this Pokémon from the back in battle.'),
  ),
  back_shiny: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny depiction of this Pokémon from the back in battle.'),
  ),
  back_female: v.pipe(
    v.nullable(v.string()),
    v.description('The female depiction of this Pokémon from the back in battle.'),
  ),
  back_shiny_female: v.pipe(
    v.nullable(v.string()),
    v.description('The shiny female depiction of this Pokémon from the back in battle.'),
  ),
  other: v.optional(
    v.pipe(
      PokemonSpritesOtherSchema,
      v.description(
        'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
      ),
    ),
  ),
  versions: v.optional(
    v.pipe(
      v.record(v.string(), v.record(v.string(), v.any())),
      v.description('Sprites grouped by generation and game. Available keys vary by resource.'),
    ),
  ),
})

export type PokemonFormSprites = v.InferOutput<typeof PokemonFormSpritesSchema>

export const PokemonFormNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonFormName = v.InferOutput<typeof PokemonFormNameSchema>

export const PokemonFormTypeSchema = v.object({
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
    v.description("The order the Pokémon's types are listed in."),
  ),
  type: v.pipe(TypeSummarySchema, v.description('The type the referenced Form has.')),
})

export type PokemonFormType = v.InferOutput<typeof PokemonFormTypeSchema>

export const PokemonFormTriggerConditionSchema = v.object({
  trigger: v.pipe(v.string(), v.description('The trigger for this form change.')),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The name of the required item, ability, or move. Only present for a resource-based trigger.',
      ),
    ),
  ),
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
      ),
    ),
  ),
  base_form: v.optional(
    v.pipe(
      PokemonFormSummarySchema,
      v.description('The required base form. Only present when the trigger specifies one.'),
    ),
  ),
})

export type PokemonFormTriggerCondition = v.InferOutput<typeof PokemonFormTriggerConditionSchema>

export const PokemonFormFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.string(),
    v.description(
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
  version: v.pipe(
    VersionSummarySchema,
    v.description('The game version this flavor text is extracted from.'),
  ),
})

export type PokemonFormFlavorText = v.InferOutput<typeof PokemonFormFlavorTextSchema>

export const PokemonFormDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(32767))),
      v.description(
        'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
      ),
    ),
  ),
  form_order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description("The order in which forms should be sorted within a species' forms."),
    ),
  ),
  is_default: v.optional(
    v.pipe(
      v.boolean(),
      v.description('True for exactly one form used as the default for each Pokémon.'),
    ),
  ),
  is_battle_only: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this form can only happen during battle.')),
  ),
  is_mega: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this form requires mega evolution.')),
  ),
  form_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description('The name of this form.'),
  ),
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon that can take on this form.')),
  sprites: v.pipe(
    PokemonFormSpritesSchema,
    v.description('A set of sprites used to depict this Pokémon form in the game.'),
    v.metadata({ readOnly: true }),
  ),
  version_group: v.pipe(
    VersionGroupSummarySchema,
    v.description('The version group this Pokémon form was introduced in.'),
  ),
  form_names: v.pipe(
    v.array(PokemonFormNameSchema),
    v.description(
      'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
    ),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(PokemonFormNameSchema),
    v.description(
      'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
    ),
    v.metadata({ readOnly: true }),
  ),
  types: v.pipe(
    v.array(PokemonFormTypeSchema),
    v.description('A list of details showing types this Pokémon form has.'),
    v.metadata({ readOnly: true }),
  ),
  trigger_conditions: v.pipe(
    v.array(PokemonFormTriggerConditionSchema),
    v.description(
      'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
    ),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(PokemonFormFlavorTextSchema),
    v.description('The flavor text of this form listed in different languages and versions.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonFormDetail = v.InferOutput<typeof PokemonFormDetailSchema>

export const PokemonHabitatNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonHabitatName = v.InferOutput<typeof PokemonHabitatNameSchema>

export const PokemonHabitatDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  names: v.pipe(
    v.array(PokemonHabitatNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of the Pokémon species that can be found in this habitat.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonHabitatDetail = v.InferOutput<typeof PokemonHabitatDetailSchema>

export const PokemonShapeAwesomeNameSchema = v.object({
  awesome_name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description('The localized "scientific" name for an API resource in a specific language.'),
  ),
  language: v.pipe(
    LanguageSummarySchema,
    v.description('The language this "scientific" name is in.'),
  ),
})

export type PokemonShapeAwesomeName = v.InferOutput<typeof PokemonShapeAwesomeNameSchema>

export const PokemonShapeNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonShapeName = v.InferOutput<typeof PokemonShapeNameSchema>

export const PokemonShapeDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  awesome_names: v.pipe(
    v.array(PokemonShapeAwesomeNameSchema),
    v.description('The "scientific" name of this Pokémon shape listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(PokemonShapeNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokemon_species: v.pipe(
    v.array(PokemonSpeciesSummarySchema),
    v.description('A list of the Pokémon species that have this shape.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonShapeDetail = v.InferOutput<typeof PokemonShapeDetailSchema>

export const PokemonSpeciesDescriptionSchema = v.object({
  description: v.optional(
    v.pipe(
      v.pipe(v.string(), v.maxCodePoints(2000)),
      v.description('The localized description for an API resource in a specific language.'),
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonSpeciesDescription = v.InferOutput<typeof PokemonSpeciesDescriptionSchema>

export const PokemonSpeciesNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type PokemonSpeciesName = v.InferOutput<typeof PokemonSpeciesNameSchema>

export const PokemonSpeciesPalParkEncounterSchema = v.object({
  base_score: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767))),
      v.description(
        'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
      ),
    ),
  ),
  rate: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('The base rate for encountering the referenced Pokémon in this pal park area.'),
  ),
  area: v.pipe(
    PalParkAreaSummarySchema,
    v.description('The pal park area where this encounter happens.'),
  ),
})

export type PokemonSpeciesPalParkEncounter = v.InferOutput<
  typeof PokemonSpeciesPalParkEncounterSchema
>

export const PokemonSpeciesFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.string(),
    v.description(
      "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    ),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
  version: v.pipe(
    VersionSummarySchema,
    v.description('The game version this flavor text is extracted from.'),
  ),
})

export type PokemonSpeciesFlavorText = v.InferOutput<typeof PokemonSpeciesFlavorTextSchema>

export const PokemonSpeciesGenusSchema = v.object({
  genus: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(30)),
    v.description('The localized genus for the referenced Pokémon species'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this genus is in.')),
})

export type PokemonSpeciesGenus = v.InferOutput<typeof PokemonSpeciesGenusSchema>

export const PokemonSpeciesVarietySchema = v.object({
  is_default: v.pipe(v.boolean(), v.description('Whether this variety is the default variety.')),
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon variety.')),
})

export type PokemonSpeciesVariety = v.InferOutput<typeof PokemonSpeciesVarietySchema>

export const PokemonSpeciesDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(32767))),
      v.description(
        'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
      ),
    ),
  ),
  gender_rate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(8))),
      v.description('The chance of this Pokémon being female, in eighths; or -1 for genderless.'),
    ),
  ),
  capture_rate: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        'The base capture rate; up to 255. The higher the number, the easier the catch.',
      ),
    ),
  ),
  base_happiness: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
      ),
    ),
  ),
  is_baby: v.optional(v.pipe(v.boolean(), v.description('Whether or not this is a baby Pokémon.'))),
  is_legendary: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this is a legendary Pokémon.')),
  ),
  is_mythical: v.optional(
    v.pipe(v.boolean(), v.description('Whether or not this is a mythical Pokémon.')),
  ),
  hatch_counter: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))),
      v.description(
        "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
      ),
    ),
  ),
  has_gender_differences: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not this Pokémon has visual gender differences.'),
    ),
  ),
  forms_switchable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not this Pokémon has multiple forms and can switch between them.'),
    ),
  ),
  growth_rate: v.pipe(
    GrowthRateSummarySchema,
    v.description('The rate at which this Pokémon species gains levels.'),
  ),
  pokedex_numbers: v.pipe(
    v.array(PokemonDexEntrySchema),
    v.description(
      'A list of Pokedexes and the indexes reserved within them for this Pokémon species.',
    ),
    v.metadata({ readOnly: true }),
  ),
  egg_groups: v.pipe(
    v.array(EggGroupSummarySchema),
    v.description('A list of egg groups this Pokémon species is a member of.'),
    v.metadata({ readOnly: true }),
  ),
  color: v.pipe(
    PokemonColorSummarySchema,
    v.description('The color of this Pokémon for Pokédex search.'),
  ),
  shape: v.pipe(
    PokemonShapeSummarySchema,
    v.description('The shape of this Pokémon for Pokédex search.'),
  ),
  evolves_from_species: v.pipe(
    v.union([PokemonSpeciesSummarySchema, v.null()]),
    v.description('The Pokémon species that evolves into this Pokemon_species.'),
  ),
  evolution_chain: v.pipe(
    EvolutionChainSummarySchema,
    v.description('The evolution chain this Pokémon species is a member of.'),
  ),
  habitat: v.pipe(
    v.union([PokemonHabitatSummarySchema, v.null()]),
    v.description('The habitat this Pokémon species can be encountered in.'),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation this Pokémon species was introduced in.'),
  ),
  names: v.pipe(
    v.array(PokemonSpeciesNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pal_park_encounters: v.pipe(
    v.array(PokemonSpeciesPalParkEncounterSchema),
    v.description('A list of encounters that can be had with this Pokémon species in pal park.'),
    v.metadata({ readOnly: true }),
  ),
  form_descriptions: v.pipe(
    v.array(PokemonSpeciesDescriptionSchema),
    v.description('Descriptions of different forms Pokémon take on within the Pokémon species.'),
    v.metadata({ readOnly: true }),
  ),
  flavor_text_entries: v.pipe(
    v.array(PokemonSpeciesFlavorTextSchema),
    v.description('A list of flavor text entries for this Pokémon species.'),
    v.metadata({ readOnly: true }),
  ),
  genera: v.pipe(
    v.array(PokemonSpeciesGenusSchema),
    v.description('The genus of this Pokémon species listed in multiple languages.'),
    v.metadata({ readOnly: true }),
  ),
  varieties: v.pipe(
    v.array(PokemonSpeciesVarietySchema),
    v.description('A list of the Pokémon that exist within this Pokémon species.'),
    v.metadata({ readOnly: true }),
  ),
})

export type PokemonSpeciesDetail = v.InferOutput<typeof PokemonSpeciesDetailSchema>

export const RegionNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type RegionName = v.InferOutput<typeof RegionNameSchema>

export const RegionDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  locations: v.pipe(
    v.array(LocationSummarySchema),
    v.description('A list of locations that can be found in this region.'),
    v.metadata({ readOnly: true }),
  ),
  main_generation: v.pipe(
    v.union([GenerationSummarySchema, v.null()]),
    v.description('The generation this region was introduced in.'),
    v.metadata({ readOnly: true }),
  ),
  names: v.pipe(
    v.array(RegionNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  pokedexes: v.pipe(
    v.array(PokedexSummarySchema),
    v.description('A list of pokédexes that catalogue Pokémon in this region.'),
    v.metadata({ readOnly: true }),
  ),
  version_groups: v.pipe(
    v.array(VersionGroupSummarySchema),
    v.description('A list of version groups where this region can be visited.'),
    v.metadata({ readOnly: true }),
  ),
})

export type RegionDetail = v.InferOutput<typeof RegionDetailSchema>

export const StatAffectingMovesSchema = v.object({
  increase: v.pipe(
    v.array(MoveStatChangeSchema),
    v.description('A list of moves and how they change the referenced stat.'),
  ),
  decrease: v.pipe(
    v.array(MoveStatChangeSchema),
    v.description('A list of moves and how they change the referenced stat.'),
  ),
})

export type StatAffectingMoves = v.InferOutput<typeof StatAffectingMovesSchema>

export const StatAffectingNaturesSchema = v.object({
  increase: v.pipe(
    v.array(NatureSummarySchema),
    v.description('A list of natures and how they change the referenced stat.'),
  ),
  decrease: v.pipe(
    v.array(NatureSummarySchema),
    v.description('A list of nature sand how they change the referenced stat.'),
  ),
})

export type StatAffectingNatures = v.InferOutput<typeof StatAffectingNaturesSchema>

export const StatNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type StatName = v.InferOutput<typeof StatNameSchema>

export const StatDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('ID the games use for this stat.'),
  ),
  is_battle_only: v.optional(
    v.pipe(v.boolean(), v.description('Whether this stat only exists within a battle.')),
  ),
  affecting_moves: v.pipe(
    StatAffectingMovesSchema,
    v.description('A detail of moves which affect this stat positively or negatively.'),
    v.metadata({ readOnly: true }),
  ),
  affecting_natures: v.pipe(
    StatAffectingNaturesSchema,
    v.description('A detail of natures which affect this stat positively or negatively.'),
    v.metadata({ readOnly: true }),
  ),
  affecting_items: v.pipe(
    v.array(ItemSummarySchema),
    v.description('Items that affect this stat, such as vitamins and battle items.'),
    v.metadata({ readOnly: true }),
  ),
  characteristics: v.pipe(
    v.array(CharacteristicSummarySchema),
    v.description(
      'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
    ),
    v.metadata({ readOnly: true }),
  ),
  move_damage_class: v.pipe(
    v.union([MoveDamageClassSummarySchema, v.null()]),
    v.description('The class of damage this stat is directly related to.'),
  ),
  names: v.pipe(
    v.array(StatNameSchema),
    v.description('The name of this resource listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
})

export type StatDetail = v.InferOutput<typeof StatDetailSchema>

export const SuperContestEffectFlavorTextSchema = v.object({
  flavor_text: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(500)),
    v.description('The localized flavor text for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type SuperContestEffectFlavorText = v.InferOutput<typeof SuperContestEffectFlavorTextSchema>

export const SuperContestEffectDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  appeal: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(32767)),
    v.description('The level of appeal this super contest effect has.'),
  ),
  flavor_text_entries: v.pipe(
    v.array(SuperContestEffectFlavorTextSchema),
    v.description('The flavor text of this super contest effect listed in different languages.'),
    v.metadata({ readOnly: true }),
  ),
  moves: v.pipe(
    v.array(MoveSummarySchema),
    v.description('A list of moves that have the effect when used in super contests.'),
    v.metadata({ readOnly: true }),
  ),
})

export type SuperContestEffectDetail = v.InferOutput<typeof SuperContestEffectDetailSchema>

export const TypeRelationshipsSchema = v.object({
  no_damage_to: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types this type has no effect on.'),
  ),
  half_damage_to: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types this type is not very effect against.'),
  ),
  double_damage_to: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types this type is very effect against.'),
  ),
  no_damage_from: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types that have no effect on this type.'),
  ),
  half_damage_from: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types that are not very effective against this type.'),
  ),
  double_damage_from: v.pipe(
    v.array(TypeSummarySchema),
    v.description('A list of types that are very effective against this type.'),
  ),
})

export type TypeRelationships = v.InferOutput<typeof TypeRelationshipsSchema>

export const TypePastRelationshipsSchema = v.object({
  generation: v.pipe(
    GenerationSummarySchema,
    v.description(
      'The last generation in which the referenced type had the listed damage relations',
    ),
  ),
  damage_relations: v.pipe(
    TypeRelationshipsSchema,
    v.description(
      'The damage relations the referenced type had up to and including the listed generation',
    ),
  ),
})

export type TypePastRelationships = v.InferOutput<typeof TypePastRelationshipsSchema>

export const TypeGameIndexSchema = v.object({
  game_index: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647)),
    v.description('The internal id of an API resource within game data.'),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation relevent to this game index.'),
  ),
})

export type TypeGameIndex = v.InferOutput<typeof TypeGameIndexSchema>

export const TypeNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type TypeName = v.InferOutput<typeof TypeNameSchema>

export const TypePokemonSchema = v.object({
  slot: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(2)),
    v.description("The order the Pokémon's types are listed in."),
  ),
  pokemon: v.pipe(PokemonSummarySchema, v.description('The Pokémon that has the referenced type.')),
})

export type TypePokemon = v.InferOutput<typeof TypePokemonSchema>

export const TypeGameSpriteSchema = v.partial(
  v.object({
    name_icon: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL of the icon displaying the type name in this game, or null if unavailable.',
      ),
    ),
    symbol_icon: v.pipe(
      v.nullable(v.string()),
      v.description('The URL of the type symbol icon in this game, or null if unavailable.'),
    ),
  }),
)

export type TypeGameSprite = v.InferOutput<typeof TypeGameSpriteSchema>

export const TypeDetailSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The identifier for this resource.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(200)),
      v.description('The name for this resource.'),
    ),
    damage_relations: v.pipe(
      TypeRelationshipsSchema,
      v.description('A detail of how effective this type is toward others and vice versa.'),
      v.metadata({ readOnly: true }),
    ),
    past_damage_relations: v.pipe(
      v.array(TypePastRelationshipsSchema),
      v.description(
        'A list of details of how effective this type was toward others and vice versa in previous generations',
      ),
      v.metadata({ readOnly: true }),
    ),
    game_indices: v.pipe(
      v.array(TypeGameIndexSchema),
      v.description('A list of game indices relevent to this item by generation.'),
      v.metadata({ readOnly: true }),
    ),
    generation: v.pipe(
      GenerationSummarySchema,
      v.description('The generation this type was introduced in.'),
    ),
    move_damage_class: v.pipe(
      v.union([MoveDamageClassSummarySchema, v.null()]),
      v.description('The class of damage inflicted by this type.'),
    ),
    names: v.pipe(
      v.array(TypeNameSchema),
      v.description('The name of this resource listed in different languages.'),
      v.metadata({ readOnly: true }),
    ),
    pokemon: v.pipe(
      v.array(TypePokemonSchema),
      v.description('A list of details of Pokémon that have this type.'),
      v.metadata({ readOnly: true }),
    ),
    moves: v.pipe(
      v.array(MoveSummarySchema),
      v.description('A list of moves that have this type.'),
      v.metadata({ readOnly: true }),
    ),
    sprites: v.pipe(
      v.record(v.string(), v.record(v.string(), TypeGameSpriteSchema)),
      v.description(
        'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
      ),
      v.metadata({ readOnly: true }),
    ),
  }),
  v.description('Serializer for the Type resource'),
)

export type TypeDetail = v.InferOutput<typeof TypeDetailSchema>

export const VersionNameSchema = v.object({
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The localized name for an API resource in a specific language.'),
  ),
  language: v.pipe(LanguageSummarySchema, v.description('The language this name is in.')),
})

export type VersionName = v.InferOutput<typeof VersionNameSchema>

export const VersionDetailSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The identifier for this resource.'),
      v.metadata({ readOnly: true }),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(200)),
      v.description('The name for this resource.'),
    ),
    names: v.pipe(
      v.array(VersionNameSchema),
      v.description('The name of this resource listed in different languages.'),
      v.metadata({ readOnly: true }),
    ),
    version_group: v.pipe(
      VersionGroupSummarySchema,
      v.description('The version group this version belongs to.'),
    ),
  }),
  v.description(
    "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
  ),
)

export type VersionDetail = v.InferOutput<typeof VersionDetailSchema>

export const VersionGroupDetailSchema = v.object({
  id: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The identifier for this resource.'),
    v.metadata({ readOnly: true }),
  ),
  name: v.pipe(
    v.pipe(v.string(), v.maxCodePoints(200)),
    v.description('The name for this resource.'),
  ),
  order: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(-1), v.maxValue(32767))),
      v.description(
        'Order for sorting. Almost by date of release, except similar versions are grouped together.',
      ),
    ),
  ),
  generation: v.pipe(
    GenerationSummarySchema,
    v.description('The generation this version was introduced in.'),
  ),
  move_learn_methods: v.pipe(
    v.array(MoveLearnMethodSummarySchema),
    v.description('A list of methods in which Pokémon can learn moves in this version group.'),
    v.metadata({ readOnly: true }),
  ),
  pokedexes: v.pipe(
    v.array(PokedexSummarySchema),
    v.description('A list of Pokédexes introduces in this version group.'),
    v.metadata({ readOnly: true }),
  ),
  regions: v.pipe(
    v.array(RegionSummarySchema),
    v.description('A list of regions that can be visited in this version group.'),
    v.metadata({ readOnly: true }),
  ),
  versions: v.pipe(
    v.array(VersionSummarySchema),
    v.description('The versions this version group owns.'),
    v.metadata({ readOnly: true }),
  ),
})

export type VersionGroupDetail = v.InferOutput<typeof VersionGroupDetailSchema>

export const getApiV2MetaIndexHandler = defineHandler({ response: PokeapiMetaResponseSchema })

export const getApiV2AbilityIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedAbilitySummaryListSchema,
})

export const getApiV2AbilityIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: AbilityDetailSchema,
})

export const getApiV2BerryIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedBerrySummaryListSchema,
})

export const getApiV2BerryIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BerryDetailSchema,
})

export const getApiV2BerryFirmnessIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedBerryFirmnessSummaryListSchema,
})

export const getApiV2BerryFirmnessIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BerryFirmnessDetailSchema,
})

export const getApiV2BerryFlavorIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedBerryFlavorSummaryListSchema,
})

export const getApiV2BerryFlavorIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: BerryFlavorDetailSchema,
})

export const getApiV2CharacteristicIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedCharacteristicSummaryListSchema,
})

export const getApiV2CharacteristicIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CharacteristicDetailSchema,
})

export const getApiV2ContestTypeIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedContestTypeSummaryListSchema,
})

export const getApiV2ContestTypeIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContestTypeDetailSchema,
})

export const getApiV2ContestEffectIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedContestEffectSummaryListSchema,
})

export const getApiV2ContestEffectIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ContestEffectDetailSchema,
})

export const getApiV2EggGroupIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEggGroupSummaryListSchema,
})

export const getApiV2EggGroupIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EggGroupDetailSchema,
})

export const getApiV2EncounterMethodIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEncounterMethodSummaryListSchema,
})

export const getApiV2EncounterMethodIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EncounterMethodDetailSchema,
})

export const getApiV2EncounterConditionIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEncounterConditionSummaryListSchema,
})

export const getApiV2EncounterConditionIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EncounterConditionDetailSchema,
})

export const getApiV2EncounterConditionValueIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEncounterConditionValueSummaryListSchema,
})

export const getApiV2EncounterConditionValueIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EncounterConditionValueDetailSchema,
})

export const getApiV2EvolutionChainIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedEvolutionChainSummaryListSchema,
})

export const getApiV2EvolutionChainIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EvolutionChainDetailSchema,
})

export const getApiV2EvolutionTriggerIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEvolutionTriggerSummaryListSchema,
})

export const getApiV2EvolutionTriggerIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EvolutionTriggerDetailSchema,
})

export const getApiV2EvolutionVariableIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedEvolutionVariableSummaryListSchema,
})

export const getApiV2EvolutionVariableIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: EvolutionVariableDetailSchema,
})

export const getApiV2GenerationIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedGenerationSummaryListSchema,
})

export const getApiV2GenerationIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GenerationDetailSchema,
})

export const getApiV2GenderIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedGenderSummaryListSchema,
})

export const getApiV2GenderIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GenderDetailSchema,
})

export const getApiV2GrowthRateIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedGrowthRateSummaryListSchema,
})

export const getApiV2GrowthRateIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: GrowthRateDetailSchema,
})

export const getApiV2ItemIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedItemSummaryListSchema,
})

export const getApiV2ItemIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemDetailSchema,
})

export const getApiV2ItemCategoryIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedItemCategorySummaryListSchema,
})

export const getApiV2ItemCategoryIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemCategoryDetailSchema,
})

export const getApiV2ItemAttributeIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedItemAttributeSummaryListSchema,
})

export const getApiV2ItemAttributeIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemAttributeDetailSchema,
})

export const getApiV2ItemFlingEffectIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedItemFlingEffectSummaryListSchema,
})

export const getApiV2ItemFlingEffectIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemFlingEffectDetailSchema,
})

export const getApiV2ItemPocketIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedItemPocketSummaryListSchema,
})

export const getApiV2ItemPocketIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: ItemPocketDetailSchema,
})

export const getApiV2CurrencyIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedCurrencySummaryListSchema,
})

export const getApiV2CurrencyIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: CurrencyDetailSchema,
})

export const getApiV2LanguageIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedLanguageSummaryListSchema,
})

export const getApiV2LanguageIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LanguageDetailSchema,
})

export const getApiV2LocationIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedLocationSummaryListSchema,
})

export const getApiV2LocationIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: LocationDetailSchema,
})

export const getApiV2LocationAreaIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedLocationAreaSummaryListSchema,
})

export const getApiV2LocationAreaIdIndexHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: LocationAreaDetailSchema,
})

export const getApiV2MachineIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedMachineSummaryListSchema,
})

export const getApiV2MachineIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MachineDetailSchema,
})

export const getApiV2MoveIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveSummaryListSchema,
})

export const getApiV2MoveIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveDetailSchema,
})

export const getApiV2MoveAilmentIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveMetaAilmentSummaryListSchema,
})

export const getApiV2MoveAilmentIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveMetaAilmentDetailSchema,
})

export const getApiV2MoveBattleStyleIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveBattleStyleSummaryListSchema,
})

export const getApiV2MoveBattleStyleIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveBattleStyleDetailSchema,
})

export const getApiV2MoveCategoryIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveMetaCategorySummaryListSchema,
})

export const getApiV2MoveCategoryIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveMetaCategoryDetailSchema,
})

export const getApiV2MoveDamageClassIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveDamageClassSummaryListSchema,
})

export const getApiV2MoveDamageClassIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveDamageClassDetailSchema,
})

export const getApiV2MoveLearnMethodIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveLearnMethodSummaryListSchema,
})

export const getApiV2MoveLearnMethodIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveLearnMethodDetailSchema,
})

export const getApiV2MoveTargetIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedMoveTargetSummaryListSchema,
})

export const getApiV2MoveTargetIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: MoveTargetDetailSchema,
})

export const getApiV2NatureIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedNatureSummaryListSchema,
})

export const getApiV2NatureIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: NatureDetailSchema,
})

export const getApiV2PalParkAreaIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPalParkAreaSummaryListSchema,
})

export const getApiV2PalParkAreaIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PalParkAreaDetailSchema,
})

export const getApiV2PokedexIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokedexSummaryListSchema,
})

export const getApiV2PokedexIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokedexDetailSchema,
})

export const getApiV2PokemonIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonSummaryListSchema,
})

export const getApiV2PokemonIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonDetailSchema,
})

export const getApiV2PokemonColorIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonColorSummaryListSchema,
})

export const getApiV2PokemonColorIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonColorDetailSchema,
})

export const getApiV2PokemonFormIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonFormSummaryListSchema,
})

export const getApiV2PokemonFormIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonFormDetailSchema,
})

export const getApiV2PokemonHabitatIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonHabitatSummaryListSchema,
})

export const getApiV2PokemonHabitatIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonHabitatDetailSchema,
})

export const getApiV2PokemonShapeIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonShapeSummaryListSchema,
})

export const getApiV2PokemonShapeIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonShapeDetailSchema,
})

export const getApiV2PokemonSpeciesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokemonSpeciesSummaryListSchema,
})

export const getApiV2PokemonSpeciesIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokemonSpeciesDetailSchema,
})

export const getApiV2PokeathlonStatIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedPokeathlonStatSummaryListSchema,
})

export const getApiV2PokeathlonStatIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: PokeathlonStatDetailSchema,
})

export const getApiV2RegionIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedRegionSummaryListSchema,
})

export const getApiV2RegionIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RegionDetailSchema,
})

export const getApiV2StatIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedStatSummaryListSchema,
})

export const getApiV2StatIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: StatDetailSchema,
})

export const getApiV2SuperContestEffectIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: PaginatedSuperContestEffectSummaryListSchema,
})

export const getApiV2SuperContestEffectIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: SuperContestEffectDetailSchema,
})

export const getApiV2TypeIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedTypeSummaryListSchema,
})

export const getApiV2TypeIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: TypeDetailSchema,
})

export const getApiV2VersionIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedVersionSummaryListSchema,
})

export const getApiV2VersionIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: VersionDetailSchema,
})

export const getApiV2VersionGroupIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      q: v.string(),
    }),
  ),
  response: PaginatedVersionGroupSummaryListSchema,
})

export const getApiV2VersionGroupIdIndexHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: VersionGroupDetailSchema,
})

export const getApiV2PokemonPokemonIdEncountersHandler = defineHandler({
  param: v.object({
    pokemon_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  response: v.array(PokemonEncounterResponseSchema),
})
