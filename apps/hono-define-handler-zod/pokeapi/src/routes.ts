import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const VersionGroupSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type VersionGroupSummary = z.infer<typeof VersionGroupSummarySchema>

export const LanguageSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type LanguageSummary = z.infer<typeof LanguageSummarySchema>

export const AbilityChangeEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type AbilityChangeEffectText = z.infer<typeof AbilityChangeEffectTextSchema>

export const AbilityChangeSchema = z.object({
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which the previous effect of this ability originated.',
  }),
  effect_entries: z
    .array(AbilityChangeEffectTextSchema)
    .meta({
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
})

export type AbilityChange = z.infer<typeof AbilityChangeSchema>

export const GenerationSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type GenerationSummary = z.infer<typeof GenerationSummarySchema>

export const AbilityNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type AbilityName = z.infer<typeof AbilityNameSchema>

export const AbilityEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  short_effect: z.string().max(300).meta({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type AbilityEffectText = z.infer<typeof AbilityEffectTextSchema>

export const AbilityFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this text resource is in.' }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group that uses this flavor text.',
  }),
})

export type AbilityFlavorText = z.infer<typeof AbilityFlavorTextSchema>

export const PokemonSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonSummary = z.infer<typeof PokemonSummarySchema>

export const AbilityPokemonDetailSchema = z.object({
  is_hidden: z
    .boolean()
    .meta({ description: 'Whether or not this a hidden ability for the referenced Pokémon.' })
    .exactOptional(),
  slot: z
    .int()
    .min(1)
    .max(3)
    .meta({
      description:
        "Pokémon have 3 ability 'slots' which hold references to possible abilities they could have. This is the slot of this ability for the referenced pokemon.",
    }),
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon this ability could belong to.' }),
})

export type AbilityPokemonDetail = z.infer<typeof AbilityPokemonDetailSchema>

export const AbilityDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  is_main_series: z
    .boolean()
    .meta({
      description: 'Whether or not this ability originated in the main series of the video games.',
    })
    .exactOptional(),
  generation: GenerationSummarySchema.meta({
    description: 'The generation this ability originated in.',
  }),
  names: z
    .array(AbilityNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  effect_entries: z
    .array(AbilityEffectTextSchema)
    .meta({
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
  effect_changes: z
    .array(AbilityChangeSchema)
    .meta({
      description: 'The list of previous effects this ability has had across version groups.',
      readOnly: true,
    }),
  flavor_text_entries: z
    .array(AbilityFlavorTextSchema)
    .meta({
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
  pokemon: z
    .array(AbilityPokemonDetailSchema)
    .meta({
      description: 'A list of Pokémon that could potentially have this ability.',
      readOnly: true,
    }),
})

export type AbilityDetail = z.infer<typeof AbilityDetailSchema>

export const AbilitySummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type AbilitySummary = z.infer<typeof AbilitySummarySchema>

export const BerryFirmnessSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type BerryFirmnessSummary = z.infer<typeof BerryFirmnessSummarySchema>

export const BerryFlavorSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type BerryFlavorSummary = z.infer<typeof BerryFlavorSummarySchema>

export const BerryFlavorMapSchema = z.object({
  potency: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'How powerful the referenced flavor is for this berry.' }),
  flavor: BerryFlavorSummarySchema.meta({ description: 'The referenced berry flavor.' }),
})

export type BerryFlavorMap = z.infer<typeof BerryFlavorMapSchema>

export const ItemSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ItemSummary = z.infer<typeof ItemSummarySchema>

export const TypeSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type TypeSummary = z.infer<typeof TypeSummarySchema>

export const BerryDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  growth_time: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'Time it takes the tree to grow one stage, in hours. Berry trees go through four of these growth stages before they can be picked.',
    })
    .exactOptional(),
  max_harvest: z
    .int()
    .min(0)
    .max(15)
    .nullable()
    .meta({
      description:
        'The maximum number of these berries that can grow on one tree in Generation IV.',
    })
    .exactOptional(),
  natural_gift_power: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The power of the move "Natural Gift" when used with this Berry.' })
    .exactOptional(),
  size: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The size of this Berry, in millimeters.' })
    .exactOptional(),
  smoothness: z
    .int()
    .min(20)
    .max(60)
    .nullable()
    .meta({ description: 'The smoothness of this Berry, used in making Pokéblocks or Poffins.' })
    .exactOptional(),
  soil_dryness: z
    .int()
    .min(4)
    .max(35)
    .nullable()
    .meta({
      description:
        'The speed at which this Berry dries out the soil as it grows. A higher rate means the soil dries more quickly.',
    })
    .exactOptional(),
  firmness: z
    .xor([BerryFirmnessSummarySchema, z.null()])
    .meta({ description: 'The firmness of this berry, used in making Pokéblocks or Poffins.' }),
  flavors: z
    .array(BerryFlavorMapSchema)
    .meta({
      description:
        'A list of references to each flavor a berry can have and the potency of each of those flavors in regard to this berry.',
      readOnly: true,
    }),
  item: ItemSummarySchema.meta({
    description:
      'Berries are actually items. This is a reference to the item specific data for this berry.',
  }),
  natural_gift_type: z
    .xor([TypeSummarySchema, z.null()])
    .meta({ description: 'The type inherited by "Natural Gift" when used with this Berry.' }),
})

export type BerryDetail = z.infer<typeof BerryDetailSchema>

export const BerrySummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type BerrySummary = z.infer<typeof BerrySummarySchema>

export const BerryFirmnessNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type BerryFirmnessName = z.infer<typeof BerryFirmnessNameSchema>

export const BerryFirmnessDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  berries: z
    .array(BerrySummarySchema)
    .meta({ description: 'A list of the berries with this firmness.', readOnly: true }),
  names: z
    .array(BerryFirmnessNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type BerryFirmnessDetail = z.infer<typeof BerryFirmnessDetailSchema>

export const BerryFlavorBerryMapSchema = z.object({
  potency: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'How powerful the referenced flavor is for this berry.' }),
  berry: BerrySummarySchema.meta({ description: 'The berry with the referenced flavor.' }),
})

export type BerryFlavorBerryMap = z.infer<typeof BerryFlavorBerryMapSchema>

export const ContestTypeSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ContestTypeSummary = z.infer<typeof ContestTypeSummarySchema>

export const BerryFlavorNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type BerryFlavorName = z.infer<typeof BerryFlavorNameSchema>

export const BerryFlavorDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  berries: z
    .array(BerryFlavorBerryMapSchema)
    .meta({ description: 'A list of the berries with this flavor.', readOnly: true }),
  contest_type: ContestTypeSummarySchema.meta({
    description: 'The contest type that correlates with this berry flavor.',
  }),
  names: z
    .array(BerryFlavorNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type BerryFlavorDetail = z.infer<typeof BerryFlavorDetailSchema>

export const CharacteristicDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type CharacteristicDescription = z.infer<typeof CharacteristicDescriptionSchema>

export const StatSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type StatSummary = z.infer<typeof StatSummarySchema>

export const CharacteristicDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  gene_modulo: z.int().meta({ description: 'The remainder of the highest stat/IV divided by 5.' }),
  possible_values: z
    .array(z.int())
    .meta({
      description:
        'The possible values of the highest stat that would result in a Pokémon recieving this characteristic when divided by 5.',
      readOnly: true,
    }),
  highest_stat: StatSummarySchema.meta({
    description: 'The stat which results in this characteristic.',
  }),
  descriptions: z
    .array(CharacteristicDescriptionSchema)
    .meta({
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
})

export type CharacteristicDetail = z.infer<typeof CharacteristicDetailSchema>

export const CharacteristicSummarySchema = z.object({
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type CharacteristicSummary = z.infer<typeof CharacteristicSummarySchema>

export const ContestEffectEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type ContestEffectEffectText = z.infer<typeof ContestEffectEffectTextSchema>

export const ContestEffectFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .max(500)
    .meta({ description: 'The localized flavor text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ContestEffectFlavorText = z.infer<typeof ContestEffectFlavorTextSchema>

export const ContestEffectDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  appeal: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'The base number of hearts the user of this move gets.' }),
  jam: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: "The base number of hearts the user's opponent loses." }),
  effect_entries: z
    .array(ContestEffectEffectTextSchema)
    .meta({
      description: 'The result of this contest effect listed in different languages.',
      readOnly: true,
    }),
  flavor_text_entries: z
    .array(ContestEffectFlavorTextSchema)
    .meta({
      description: 'The flavor text of this contest effect listed in different languages.',
      readOnly: true,
    }),
})

export type ContestEffectDetail = z.infer<typeof ContestEffectDetailSchema>

export const ContestEffectSummarySchema = z.object({
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ContestEffectSummary = z.infer<typeof ContestEffectSummarySchema>

export const ContestTypeNameSchema = z.object({
  name: z.string().max(200).meta({ description: 'The name for this contest.' }),
  color: z.string().max(10).meta({ description: "The color associated with this contest's name." }),
  language: LanguageSummarySchema.meta({ description: 'The language that this name is in.' }),
})

export type ContestTypeName = z.infer<typeof ContestTypeNameSchema>

export const ContestTypeDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  berry_flavor: BerryFlavorSummarySchema.meta({
    description: 'The berry flavor that correlates with this contest type.',
    readOnly: true,
  }),
  names: z
    .array(ContestTypeNameSchema)
    .meta({
      description: 'The name of this contest type listed in different languages.',
      readOnly: true,
    }),
})

export type ContestTypeDetail = z.infer<typeof ContestTypeDetailSchema>

export const CurrencyNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type CurrencyName = z.infer<typeof CurrencyNameSchema>

export const CurrencyDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(CurrencyNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type CurrencyDetail = z.infer<typeof CurrencyDetailSchema>

export const CurrencySummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type CurrencySummary = z.infer<typeof CurrencySummarySchema>

export const EggGroupNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EggGroupName = z.infer<typeof EggGroupNameSchema>

export const PokemonSpeciesSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonSpeciesSummary = z.infer<typeof PokemonSpeciesSummarySchema>

export const EggGroupDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(EggGroupNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description: 'A list of all Pokémon species that are members of this egg group.',
      readOnly: true,
    }),
})

export type EggGroupDetail = z.infer<typeof EggGroupDetailSchema>

export const EggGroupSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EggGroupSummary = z.infer<typeof EggGroupSummarySchema>

export const EncounterConditionValueSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EncounterConditionValueSummary = z.infer<typeof EncounterConditionValueSummarySchema>

export const EncounterConditionNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EncounterConditionName = z.infer<typeof EncounterConditionNameSchema>

export const EncounterConditionDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  values: z
    .array(EncounterConditionValueSummarySchema)
    .meta({
      description: 'A list of possible values for this encounter condition.',
      readOnly: true,
    }),
  names: z
    .array(EncounterConditionNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type EncounterConditionDetail = z.infer<typeof EncounterConditionDetailSchema>

export const EncounterConditionSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EncounterConditionSummary = z.infer<typeof EncounterConditionSummarySchema>

export const EncounterConditionValueNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EncounterConditionValueName = z.infer<typeof EncounterConditionValueNameSchema>

export const EncounterConditionValueDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  condition: EncounterConditionSummarySchema.meta({
    description: 'The condition this encounter condition value pertains to.',
  }),
  names: z
    .array(EncounterConditionValueNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type EncounterConditionValueDetail = z.infer<typeof EncounterConditionValueDetailSchema>

export const EncounterMethodNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EncounterMethodName = z.infer<typeof EncounterMethodNameSchema>

export const EncounterMethodDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  order: z
    .int()
    .min(-1)
    .max(32767)
    .nullable()
    .meta({ description: 'A good value for sorting.' })
    .exactOptional(),
  names: z
    .array(EncounterMethodNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type EncounterMethodDetail = z.infer<typeof EncounterMethodDetailSchema>

export const EncounterMethodSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EncounterMethodSummary = z.infer<typeof EncounterMethodSummarySchema>

export const EncounterPokemonDetailSchema = z.object({
  min_perfect_ivs: z
    .int()
    .min(0)
    .max(6)
    .nullable()
    .meta({ description: 'The minimum number of perfect IVs, or null if unspecified.' })
    .exactOptional(),
  always_shiny: z
    .boolean()
    .meta({ description: 'Whether the encountered Pokémon is always shiny.' })
    .exactOptional(),
  never_shiny: z
    .boolean()
    .meta({ description: 'Whether the encountered Pokémon can never be shiny.' })
    .exactOptional(),
  is_alpha: z
    .boolean()
    .meta({ description: 'Whether the encountered Pokémon is an alpha Pokémon.' })
    .exactOptional(),
})

export type EncounterPokemonDetail = z.infer<typeof EncounterPokemonDetailSchema>

export const EvolutionTriggerSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EvolutionTriggerSummary = z.infer<typeof EvolutionTriggerSummarySchema>

export const MoveSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveSummary = z.infer<typeof MoveSummarySchema>

export const LocationSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type LocationSummary = z.infer<typeof LocationSummarySchema>

export const RegionSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type RegionSummary = z.infer<typeof RegionSummarySchema>

export const PokemonFormSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonFormSummary = z.infer<typeof PokemonFormSummarySchema>

export const NatureSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type NatureSummary = z.infer<typeof NatureSummarySchema>

export const EvolutionVariableSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EvolutionVariableSummary = z.infer<typeof EvolutionVariableSummarySchema>

export const EvolutionConditionExpressionSchema = z.object({
  expression: z
    .string()
    .meta({
      description:
        "Evaluatable RPN condition expression using evolution variables (e.g. 'EC 100 % 0 ==')",
    }),
  percentage_chance: z
    .number()
    .nullable()
    .meta({ description: 'Percentage chance of evolution under this condition (0-100)' }),
  variables: z
    .array(EvolutionVariableSummarySchema)
    .meta({ description: 'Evolution variables referenced in the expression' }),
})

export type EvolutionConditionExpression = z.infer<typeof EvolutionConditionExpressionSchema>

export const PokemonEvolutionSchema = z.object({
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which these evolution requirements apply.',
  }),
  is_default: z
    .boolean()
    .meta({
      description:
        "Whether the evolution is considered as the expected evolution in a main series game. Each unique Pokémon variety of a line capable of evolution should have exactly one 'default' evolution. For example, the Meowth species has three default evolutions as there are three distinct varieties it can evolve into: Persian, Alolan Persian, and Perrserker.",
    })
    .exactOptional(),
  item: z
    .xor([ItemSummarySchema, z.null()])
    .meta({ description: 'The item required to cause evolution this into Pokémon species.' }),
  trigger: EvolutionTriggerSummarySchema.meta({
    description: 'The type of event that triggers evolution into this Pokémon species.',
  }),
  gender: z
    .int()
    .nullable()
    .meta({
      description:
        'The id of the gender of the evolving Pokémon species must be in order to evolve into this Pokémon species.',
    })
    .exactOptional(),
  held_item: z
    .xor([ItemSummarySchema, z.null()])
    .meta({
      description:
        'The item the evolving Pokémon species must be holding during the evolution trigger event to evolve into this Pokémon species.',
    }),
  known_move: z
    .xor([MoveSummarySchema, z.null()])
    .meta({
      description:
        'The move that must be known by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
  known_move_type: z
    .xor([TypeSummarySchema, z.null()])
    .meta({
      description:
        'The evolving Pokémon species must know a move with this type during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
  location: z
    .xor([LocationSummarySchema, z.null()])
    .meta({ description: 'The location the evolution must be triggered at.' }),
  min_level: z
    .int()
    .min(1)
    .max(100)
    .nullable()
    .meta({
      description:
        'The minimum required level of the evolving Pokémon species to evolve into this Pokémon species.',
    })
    .exactOptional(),
  min_happiness: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        'The minimum required level of happiness the evolving Pokémon species to evolve into this Pokémon species.',
    })
    .exactOptional(),
  min_beauty: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        'The minimum required level of beauty the evolving Pokémon species to evolve into this Pokémon species.',
    })
    .exactOptional(),
  min_affection: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        'The minimum required level of affection the evolving Pokémon species to evolve into this Pokémon species.',
    })
    .exactOptional(),
  near_special_rock: z
    .boolean()
    .meta({
      description:
        'Whether or not you need to be near a Moss Rock or Icy Rock to evolve into this Pokémon species.',
    })
    .exactOptional(),
  needs_multiplayer: z
    .boolean()
    .meta({
      description:
        'Whether or not multiplayer link play is needed to evolve into this Pokémon species (e.g. Union Circle).',
    })
    .exactOptional(),
  needs_overworld_rain: z
    .boolean()
    .meta({
      description:
        'Whether or not it must be raining in the overworld to cause evolution this Pokémon species.',
    })
    .exactOptional(),
  party_species: z
    .xor([PokemonSpeciesSummarySchema, z.null()])
    .meta({
      description:
        'The Pokémon species that must be in the players party in order for the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  party_type: z
    .xor([TypeSummarySchema, z.null()])
    .meta({
      description:
        'The player must have a Pokémon of this type in their party during the evolution trigger event in order for the evolving Pokémon species to evolve into this Pokémon species.',
    }),
  relative_physical_stats: z
    .int()
    .min(-1)
    .max(1)
    .nullable()
    .meta({
      description:
        "The required relation between the Pokémon's Attack and Defense stats. 1 means Attack > Defense. 0 means Attack = Defense. -1 means Attack < Defense.",
    })
    .exactOptional(),
  time_of_day: z
    .string()
    .max(10)
    .meta({ description: 'The required time of day. Day or night.' })
    .exactOptional(),
  trade_species: z
    .xor([PokemonSpeciesSummarySchema, z.null()])
    .meta({ description: 'Pokémon species for which this one must be traded.' }),
  turn_upside_down: z
    .boolean()
    .meta({
      description:
        'Whether or not the 3DS needs to be turned upside-down as this Pokémon levels up.',
    })
    .exactOptional(),
  region: z
    .xor([RegionSummarySchema, z.null()])
    .meta({ description: 'The required region in which this evolution can occur.' }),
  required_pokemon_form: z
    .xor([PokemonFormSummarySchema, z.null()])
    .meta({ description: 'The Pokémon form required before evolving, or null if unrestricted.' }),
  evolved_pokemon_form: z
    .xor([PokemonFormSummarySchema, z.null()])
    .meta({ description: 'The Pokémon form produced by this evolution, or null if unspecified.' }),
  used_move: z
    .xor([MoveSummarySchema, z.null()])
    .meta({
      description:
        'The move that must be used by the evolving Pokémon species during the evolution trigger event in order to evolve into this Pokémon species.',
    }),
  min_move_count: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The minimum number of times a move must be used in order to evolve into this Pokémon species.',
    })
    .exactOptional(),
  min_steps: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The minimum number of steps that must be taken in order to evolve into this Pokémon species.',
    })
    .exactOptional(),
  min_damage_taken: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The minimum amount of damage taken during the evolution trigger event in order to evolve into this Pokémon species.',
    })
    .exactOptional(),
  allowed_natures: z
    .array(NatureSummarySchema)
    .nullable()
    .meta({
      description: 'The natures that allow this evolution, or null if unrestricted.',
      readOnly: true,
    }),
  condition_expression: z
    .xor([EvolutionConditionExpressionSchema, z.null()])
    .meta({
      description:
        'An additional evolution condition expressed in reverse Polish notation, or null if none.',
      readOnly: true,
    }),
})

export type PokemonEvolution = z.infer<typeof PokemonEvolutionSchema>

type EvolutionChainLinkType = {
  is_baby: boolean
  species: z.infer<typeof PokemonSpeciesSummarySchema>
  evolution_details: z.infer<typeof PokemonEvolutionSchema>[]
  evolves_to: EvolutionChainLinkType[]
}

export const EvolutionChainLinkSchema: z.ZodType<EvolutionChainLinkType> = z.object({
  is_baby: z
    .boolean()
    .meta({
      description:
        'Whether or not this link is for a baby Pokémon. This would only ever be true on the base link.',
    }),
  species: PokemonSpeciesSummarySchema.meta({
    description: 'The Pokémon species at this point in the evolution chain.',
  }),
  evolution_details: z
    .array(PokemonEvolutionSchema)
    .meta({
      description:
        'All details regarding the specific details of the referenced Pokémon species evolution.',
    }),
  evolves_to: z
    .array(z.lazy(() => EvolutionChainLinkSchema))
    .meta({ description: 'A List of chain objects.', readOnly: true }),
})

export type EvolutionChainLink = z.infer<typeof EvolutionChainLinkSchema>

export const EvolutionChainDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  baby_trigger_item: z
    .xor([ItemSummarySchema, z.null()])
    .meta({
      description:
        'The item that a Pokémon would be holding when mating that would trigger the egg hatching a baby Pokémon rather than a basic Pokémon.',
    }),
  chain: EvolutionChainLinkSchema.meta({
    description:
      'The base chain link object. Each link contains evolution details for a Pokémon in the chain. Each link references the next Pokémon in the natural evolution order.',
    readOnly: true,
  }),
})

export type EvolutionChainDetail = z.infer<typeof EvolutionChainDetailSchema>

export const EvolutionChainSummarySchema = z.object({
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type EvolutionChainSummary = z.infer<typeof EvolutionChainSummarySchema>

export const EvolutionTriggerNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EvolutionTriggerName = z.infer<typeof EvolutionTriggerNameSchema>

export const EvolutionTriggerDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(EvolutionTriggerNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description: 'A list of pokemon species that result from this evolution trigger.',
      readOnly: true,
    }),
})

export type EvolutionTriggerDetail = z.infer<typeof EvolutionTriggerDetailSchema>

export const EvolutionVariableDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EvolutionVariableDescription = z.infer<typeof EvolutionVariableDescriptionSchema>

export const EvolutionVariableNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type EvolutionVariableName = z.infer<typeof EvolutionVariableNameSchema>

export const EvolutionVariableDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  symbol: z
    .string()
    .max(10)
    .meta({ description: 'The symbol used for this variable in evolution condition expressions.' }),
  data_type: z
    .string()
    .max(20)
    .meta({ description: 'The data type of this variable.' })
    .exactOptional(),
  source: z
    .string()
    .max(20)
    .meta({ description: 'The source of the variable value.' })
    .exactOptional(),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which this variable was introduced.',
  }),
  names: z
    .array(EvolutionVariableNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  descriptions: z
    .array(EvolutionVariableDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type EvolutionVariableDetail = z.infer<typeof EvolutionVariableDetailSchema>

export const ExperienceSchema = z.object({
  level: z.int().min(1).max(100).meta({ description: 'The level gained.' }),
  experience: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The amount of experience required to reach the referenced level.' }),
})

export type Experience = z.infer<typeof ExperienceSchema>

export const GenderPokemonSpeciesSchema = z.object({
  rate: z
    .int()
    .meta({
      description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
    }),
  pokemon_species: PokemonSpeciesSummarySchema.meta({
    description: 'A Pokémon species that can be the referenced gender.',
  }),
})

export type GenderPokemonSpecies = z.infer<typeof GenderPokemonSpeciesSchema>

export const GenderDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  pokemon_species_details: z
    .array(GenderPokemonSpeciesSchema)
    .meta({
      description:
        'A list of Pokémon species that can be this gender and how likely it is that they will be.',
      readOnly: true,
    }),
  required_for_evolution: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description:
        'A list of Pokémon species that required this gender in order for a Pokémon to evolve into them.',
      readOnly: true,
    }),
})

export type GenderDetail = z.infer<typeof GenderDetailSchema>

export const GenderSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type GenderSummary = z.infer<typeof GenderSummarySchema>

export const GenerationNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type GenerationName = z.infer<typeof GenerationNameSchema>

export const GenerationDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  abilities: z
    .array(AbilitySummarySchema)
    .meta({
      description: 'A list of abilities that were introduced in this generation.',
      readOnly: true,
    }),
  main_region: RegionSummarySchema.meta({
    description: 'The main region travelled in this generation.',
  }),
  moves: z
    .array(MoveSummarySchema)
    .meta({
      description: 'A list of moves that were introduced in this generation.',
      readOnly: true,
    }),
  names: z
    .array(GenerationNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description: 'A list of Pokémon species that were introduced in this generation.',
      readOnly: true,
    }),
  types: z
    .array(TypeSummarySchema)
    .meta({
      description: 'A list of types that were introduced in this generation.',
      readOnly: true,
    }),
  version_groups: z
    .array(VersionGroupSummarySchema)
    .meta({
      description: 'A list of version groups that were introduced in this generation.',
      readOnly: true,
    }),
})

export type GenerationDetail = z.infer<typeof GenerationDetailSchema>

export const GrowthRateDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type GrowthRateDescription = z.infer<typeof GrowthRateDescriptionSchema>

export const GrowthRateDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  formula: z
    .string()
    .max(500)
    .meta({
      description:
        'The formula used to calculate the rate at which the Pokémon species gains level.',
    }),
  descriptions: z
    .array(GrowthRateDescriptionSchema)
    .meta({
      description: 'The descriptions of this characteristic listed in different languages.',
      readOnly: true,
    }),
  levels: z
    .array(ExperienceSchema)
    .meta({
      description:
        'A list of levels and the amount of experienced needed to atain them based on this growth rate.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description: 'A list of Pokémon species that gain levels at this growth rate.',
      readOnly: true,
    }),
})

export type GrowthRateDetail = z.infer<typeof GrowthRateDetailSchema>

export const GrowthRateSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type GrowthRateSummary = z.infer<typeof GrowthRateSummarySchema>

export const ItemAttributeDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemAttributeDescription = z.infer<typeof ItemAttributeDescriptionSchema>

export const ItemAttributeNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemAttributeName = z.infer<typeof ItemAttributeNameSchema>

export const ItemAttributeDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  descriptions: z
    .array(ItemAttributeDescriptionSchema)
    .meta({
      description: 'The description of this item attribute listed in different languages.',
      readOnly: true,
    }),
  items: z
    .array(ItemSummarySchema)
    .meta({ description: 'A list of items that have this attribute.', readOnly: true }),
  names: z
    .array(ItemAttributeNameSchema)
    .meta({
      description: 'The name of this item attribute listed in different languages.',
      readOnly: true,
    }),
})

export type ItemAttributeDetail = z.infer<typeof ItemAttributeDetailSchema>

export const ItemAttributeSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ItemAttributeSummary = z.infer<typeof ItemAttributeSummarySchema>

export const ItemCategoryNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemCategoryName = z.infer<typeof ItemCategoryNameSchema>

export const ItemPocketSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ItemPocketSummary = z.infer<typeof ItemPocketSummarySchema>

export const ItemCategoryDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  items: z
    .array(ItemSummarySchema)
    .meta({ description: 'A list of items that are a part of this category.', readOnly: true }),
  names: z
    .array(ItemCategoryNameSchema)
    .meta({
      description: 'The name of this item category listed in different languages.',
      readOnly: true,
    }),
  pocket: ItemPocketSummarySchema.meta({
    description: 'The pocket items in this category would be put in.',
  }),
})

export type ItemCategoryDetail = z.infer<typeof ItemCategoryDetailSchema>

export const ItemCategorySummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ItemCategorySummary = z.infer<typeof ItemCategorySummarySchema>

export const ItemFlingEffectSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type ItemFlingEffectSummary = z.infer<typeof ItemFlingEffectSummarySchema>

export const ItemEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  short_effect: z.string().max(300).meta({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type ItemEffectText = z.infer<typeof ItemEffectTextSchema>

export const ItemFlavorTextSchema = z.object({
  text: z
    .string()
    .meta({ description: 'The localized flavor text for an API resource in a specific language.' }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group which uses this flavor text.',
  }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemFlavorText = z.infer<typeof ItemFlavorTextSchema>

export const ItemGameIndexSchema = z.object({
  game_index: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.meta({
    description: 'The generation relevent to this game index.',
  }),
})

export type ItemGameIndex = z.infer<typeof ItemGameIndexSchema>

export const ItemPriceSchema = z.object({
  purchase_price: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({
      description: 'The purchase price in this currency and version group, or null if unavailable.',
    })
    .exactOptional(),
  sell_price: z
    .int()
    .min(0)
    .max(2147483647)
    .nullable()
    .meta({
      description: 'The sell price in this currency and version group, or null if unavailable.',
    })
    .exactOptional(),
  currency: CurrencySummarySchema.meta({ description: 'The currency used for this price.' }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group to which this price applies.',
  }),
})

export type ItemPrice = z.infer<typeof ItemPriceSchema>

export const ItemNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemName = z.infer<typeof ItemNameSchema>

export const VersionSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type VersionSummary = z.infer<typeof VersionSummarySchema>

export const PokemonHeldItemVersionSchema = z.object({
  rarity: z.int().meta({ description: 'How often the item is held.' }),
  version: VersionSummarySchema.meta({ description: 'The version in which the item is held.' }),
})

export type PokemonHeldItemVersion = z.infer<typeof PokemonHeldItemVersionSchema>

export const PokemonHeldItemSchema = z.object({
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon that holds this item.' }),
  version_details: z
    .array(PokemonHeldItemVersionSchema)
    .meta({ description: 'The details for the version that this item is held in by the Pokémon.' }),
})

export type PokemonHeldItem = z.infer<typeof PokemonHeldItemSchema>

export const ItemSpritesSchema = z.object({
  default: z.string().nullable().meta({ description: 'The default depiction of this item.' }),
})

export type ItemSprites = z.infer<typeof ItemSpritesSchema>

export const MachineSummarySchema = z.object({
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MachineSummary = z.infer<typeof MachineSummarySchema>

export const ItemMachineSchema = z.object({
  machine: MachineSummarySchema.meta({
    description: 'The machine that teaches a move from an item.',
  }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group of this specific machine.',
  }),
})

export type ItemMachine = z.infer<typeof ItemMachineSchema>

export const ItemDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  fling_power: z
    .int()
    .min(0)
    .max(130)
    .nullable()
    .meta({ description: 'The power of the move Fling when used with this item.' })
    .exactOptional(),
  fling_effect: z
    .xor([ItemFlingEffectSummarySchema, z.null()])
    .meta({ description: 'The effect of the move Fling when used with this item.' }),
  attributes: z
    .array(ItemAttributeSummarySchema)
    .meta({ description: 'A list of attributes this item has.', readOnly: true }),
  category: ItemCategorySummarySchema.meta({
    description: 'The category of items this item falls into.',
  }),
  effect_entries: z
    .array(ItemEffectTextSchema)
    .meta({
      description: 'The effect of this ability listed in different languages.',
      readOnly: true,
    }),
  flavor_text_entries: z
    .array(ItemFlavorTextSchema)
    .meta({
      description: 'The flavor text of this ability listed in different languages.',
      readOnly: true,
    }),
  game_indices: z
    .array(ItemGameIndexSchema)
    .meta({
      description: 'A list of game indices relevent to this item by generation.',
      readOnly: true,
    }),
  prices: z
    .array(ItemPriceSchema)
    .meta({
      description:
        'Purchase and sell prices by currency and version group. Prices may be null when the item cannot be bought or sold.',
      readOnly: true,
    }),
  names: z
    .array(ItemNameSchema)
    .meta({ description: 'The name of this item listed in different languages.', readOnly: true }),
  held_by_pokemon: z
    .array(PokemonHeldItemSchema)
    .meta({
      description: 'A list of Pokémon that might be found in the wild holding this item.',
      readOnly: true,
    }),
  sprites: ItemSpritesSchema.meta({
    description: 'A set of sprites used to depict this item in the game.',
    readOnly: true,
  }),
  baby_trigger_for: z
    .xor([EvolutionChainSummarySchema, z.null()])
    .meta({
      description: 'An evolution chain this item requires to produce a bay during mating.',
      readOnly: true,
    }),
  machines: z
    .array(ItemMachineSchema)
    .meta({ description: 'A list of the machines related to this item.', readOnly: true }),
})

export type ItemDetail = z.infer<typeof ItemDetailSchema>

export const ItemFlingEffectEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type ItemFlingEffectEffectText = z.infer<typeof ItemFlingEffectEffectTextSchema>

export const ItemFlingEffectDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  effect_entries: z
    .array(ItemFlingEffectEffectTextSchema)
    .meta({
      description: 'The result of this fling effect listed in different languages.',
      readOnly: true,
    }),
  items: z
    .array(ItemSummarySchema)
    .meta({ description: 'A list of items that have this fling effect.', readOnly: true }),
})

export type ItemFlingEffectDetail = z.infer<typeof ItemFlingEffectDetailSchema>

export const ItemPocketNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type ItemPocketName = z.infer<typeof ItemPocketNameSchema>

export const ItemPocketDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  categories: z
    .array(ItemCategorySummarySchema)
    .meta({
      description: 'A list of item categories that are relevant to this item pocket.',
      readOnly: true,
    }),
  names: z
    .array(ItemPocketNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type ItemPocketDetail = z.infer<typeof ItemPocketDetailSchema>

export const LanguageNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type LanguageName = z.infer<typeof LanguageNameSchema>

export const LanguageDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  official: z
    .boolean()
    .meta({ description: 'Whether or not the games are published in this language.' })
    .exactOptional(),
  iso639: z
    .string()
    .max(10)
    .meta({
      description:
        'The two-letter ISO 639-1 language code. Multiple PokéAPI language records may share this code.',
    }),
  iso3166: z
    .string()
    .max(2)
    .meta({
      description:
        'The two-letter ISO 3166-1 alpha-2 code of the country or region associated with this language record. Multiple PokéAPI language records may share this code.',
    }),
  names: z
    .array(LanguageNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type LanguageDetail = z.infer<typeof LanguageDetailSchema>

export const LocationAreaEncounterVersionDetailSchema = z.object({
  rate: z.int().meta({ description: 'The chance of an encounter to occur.' }),
  version: VersionSummarySchema.meta({
    description: 'The version of the game in which the encounter can occur with the given chance.',
  }),
})

export type LocationAreaEncounterVersionDetail = z.infer<
  typeof LocationAreaEncounterVersionDetailSchema
>

export const LocationAreaEncounterRateSchema = z.object({
  encounter_method: EncounterMethodSummarySchema.meta({
    description: 'The method in which Pokémon may be encountered in an area..',
  }),
  version_details: z
    .array(LocationAreaEncounterVersionDetailSchema)
    .meta({ description: 'The chance of the encounter to occur on a version of the game.' }),
})

export type LocationAreaEncounterRate = z.infer<typeof LocationAreaEncounterRateSchema>

export const LocationAreaNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type LocationAreaName = z.infer<typeof LocationAreaNameSchema>

export const LocationAreaEncounterDetailSchema = z.object({
  min_level: z.int().meta({ description: 'The lowest level the Pokémon could be encountered at.' }),
  max_level: z
    .int()
    .meta({ description: 'The highest level the Pokémon could be encountered at.' }),
  chance: z
    .int()
    .default(0)
    .meta({ description: 'Percent chance that this encounter will occur.' })
    .exactOptional(),
  method: EncounterMethodSummarySchema.meta({
    description: 'The method by which this encounter happens.',
  }).exactOptional(),
  condition_values: z
    .array(EncounterConditionValueSummarySchema)
    .meta({
      description: 'A list of condition values that must be in effect for this encounter to occur.',
      readOnly: true,
    }),
  pokemon_details: z
    .xor([EncounterPokemonDetailSchema, z.null()])
    .meta({
      description: 'Additional properties of the encountered Pokémon, or null if unspecified.',
      readOnly: true,
    }),
})

export type LocationAreaEncounterDetail = z.infer<typeof LocationAreaEncounterDetailSchema>

export const LocationAreaPokemonEncounterVersionSchema = z.object({
  version: VersionSummarySchema.meta({
    description: 'The game version this encounter happens in.',
  }),
  max_chance: z.int().meta({ description: 'The total percentage of all encounter potential.' }),
  encounter_details: z
    .array(LocationAreaEncounterDetailSchema)
    .meta({ description: 'A list of encounters and their specifics.' }),
})

export type LocationAreaPokemonEncounterVersion = z.infer<
  typeof LocationAreaPokemonEncounterVersionSchema
>

export const LocationAreaPokemonEncounterSchema = z.object({
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon being encountered.' }),
  version_details: z
    .array(LocationAreaPokemonEncounterVersionSchema)
    .meta({
      description:
        'A list of versions and encounters with Pokémon that might happen in the referenced location area.',
    }),
})

export type LocationAreaPokemonEncounter = z.infer<typeof LocationAreaPokemonEncounterSchema>

export const LocationAreaDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  game_index: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The internal id of an API resource within game data.' }),
  encounter_method_rates: z
    .array(LocationAreaEncounterRateSchema)
    .meta({
      description:
        'A list of methods in which Pokémon may be encountered in this area and how likely the method will occur depending on the version of the game.',
      readOnly: true,
    }),
  location: LocationSummarySchema.meta({
    description: 'The region this location area can be found in.',
  }),
  names: z
    .array(LocationAreaNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_encounters: z
    .array(LocationAreaPokemonEncounterSchema)
    .meta({
      description:
        'A list of Pokémon that can be encountered in this area along with version specific details about the encounter.',
      readOnly: true,
    }),
})

export type LocationAreaDetail = z.infer<typeof LocationAreaDetailSchema>

export const LocationAreaSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type LocationAreaSummary = z.infer<typeof LocationAreaSummarySchema>

export const LocationNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type LocationName = z.infer<typeof LocationNameSchema>

export const LocationGameIndexSchema = z.object({
  game_index: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.meta({
    description: 'The generation relevent to this game index.',
  }),
})

export type LocationGameIndex = z.infer<typeof LocationGameIndexSchema>

export const LocationDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  region: z
    .xor([RegionSummarySchema, z.null()])
    .meta({ description: 'The region this location can be found in.' }),
  names: z
    .array(LocationNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  game_indices: z
    .array(LocationGameIndexSchema)
    .meta({
      description: 'A list of game indices relevent to this location by generation.',
      readOnly: true,
    }),
  areas: z
    .array(LocationAreaSummarySchema)
    .meta({ description: 'Areas that can be found within this location.', readOnly: true }),
})

export type LocationDetail = z.infer<typeof LocationDetailSchema>

export const MachineDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  item: ItemSummarySchema.meta({
    description: 'The TM or HM item that corresponds to this machine.',
  }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group that this machine applies to.',
  }),
  move: MoveSummarySchema.meta({ description: 'The move that is taught by this machine.' }),
})

export type MachineDetail = z.infer<typeof MachineDetailSchema>

export const MoveBattleStyleNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveBattleStyleName = z.infer<typeof MoveBattleStyleNameSchema>

export const MoveBattleStyleDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(MoveBattleStyleNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type MoveBattleStyleDetail = z.infer<typeof MoveBattleStyleDetailSchema>

export const MoveBattleStyleSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveBattleStyleSummary = z.infer<typeof MoveBattleStyleSummarySchema>

export const MoveEffectEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  short_effect: z.string().max(300).meta({ description: 'The localized effect text in brief.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type MoveEffectEffectText = z.infer<typeof MoveEffectEffectTextSchema>

export const MoveChangeSchema = z.object({
  accuracy: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({ description: 'The percent value of how likely this move is to be successful.' })
    .exactOptional(),
  power: z
    .int()
    .min(0)
    .max(250)
    .nullable()
    .meta({
      description:
        'The base power before the listed version group, or null if power did not change.',
    })
    .exactOptional(),
  pp: z
    .int()
    .min(0)
    .max(40)
    .nullable()
    .meta({ description: 'Power points. The number of times this move can be used.' })
    .exactOptional(),
  effect_chance: z
    .int()
    .nullable()
    .meta({
      description: 'The percent value of how likely it is this moves effect will take effect.',
    }),
  effect_entries: z
    .array(MoveEffectEffectTextSchema)
    .meta({
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
  type: z
    .xor([TypeSummarySchema, z.null()])
    .meta({ description: 'The elemental type of this move.' }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which these move stat values were in effect.',
  }),
})

export type MoveChange = z.infer<typeof MoveChangeSchema>

export const MoveComboUsageSchema = z.object({
  use_before: z
    .array(MoveSummarySchema)
    .nullable()
    .meta({ description: 'A list of moves to use before this move.' }),
  use_after: z
    .array(MoveSummarySchema)
    .nullable()
    .meta({ description: 'A list of moves to use after this move.' }),
})

export type MoveComboUsage = z.infer<typeof MoveComboUsageSchema>

export const MoveCombosSchema = z.object({
  normal: MoveComboUsageSchema.meta({
    description:
      'A detail of moves this move can be used before or after, granting additional appeal points in contests.',
  }),
  super: MoveComboUsageSchema.meta({
    description:
      'A detail of moves this move can be used before or after, granting additional appeal points in super contests.',
  }),
})

export type MoveCombos = z.infer<typeof MoveCombosSchema>

export const MoveDamageClassDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveDamageClassDescription = z.infer<typeof MoveDamageClassDescriptionSchema>

export const MoveDamageClassNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveDamageClassName = z.infer<typeof MoveDamageClassNameSchema>

export const MoveDamageClassDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  descriptions: z
    .array(MoveDamageClassDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  moves: z
    .array(MoveSummarySchema)
    .meta({ description: 'A list of moves that fall into this damage class.', readOnly: true }),
  names: z
    .array(MoveDamageClassNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type MoveDamageClassDetail = z.infer<typeof MoveDamageClassDetailSchema>

export const MoveDamageClassSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveDamageClassSummary = z.infer<typeof MoveDamageClassSummarySchema>

export const MoveEffectChangeEffectTextSchema = z.object({
  effect: z
    .string()
    .max(6000)
    .meta({ description: 'The localized effect text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this effect is in.' }),
})

export type MoveEffectChangeEffectText = z.infer<typeof MoveEffectChangeEffectTextSchema>

export const MoveEffectChangeSchema = z.object({
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which the previous effect of this ability originated.',
  }),
  effect_entries: z
    .array(MoveEffectChangeEffectTextSchema)
    .meta({
      description: 'The previous effect of this ability listed in different languages.',
      readOnly: true,
    }),
})

export type MoveEffectChange = z.infer<typeof MoveEffectChangeSchema>

export const MoveMetaAilmentSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveMetaAilmentSummary = z.infer<typeof MoveMetaAilmentSummarySchema>

export const MoveMetaCategorySummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveMetaCategorySummary = z.infer<typeof MoveMetaCategorySummarySchema>

export const MoveMetaSchema = z.object({
  ailment: MoveMetaAilmentSummarySchema.meta({
    description: 'The status ailment this move inflicts on its target.',
  }),
  category: MoveMetaCategorySummarySchema.meta({
    description: 'The category of move this move falls under, e.g. damage or ailment.',
  }),
  min_hits: z
    .int()
    .min(2)
    .max(6)
    .nullable()
    .meta({
      description: 'The minimum number of times this move hits. Null if it always only hits once.',
    })
    .exactOptional(),
  max_hits: z
    .int()
    .min(2)
    .max(10)
    .nullable()
    .meta({
      description: 'The maximum number of times this move hits. Null if it always only hits once.',
    })
    .exactOptional(),
  min_turns: z
    .int()
    .min(2)
    .max(15)
    .nullable()
    .meta({
      description:
        'The minimum number of turns this move continues to take effect. Null if it always only lasts one turn.',
    })
    .exactOptional(),
  max_turns: z
    .int()
    .min(2)
    .max(15)
    .nullable()
    .meta({
      description:
        'The maximum number of turns this move continues to take effect. Null if it always only lasts one turn.',
    })
    .exactOptional(),
  drain: z
    .int()
    .min(-100)
    .max(100)
    .nullable()
    .meta({
      description:
        'HP drain (if positive) or Recoil damage (if negative), in percent of damage done.',
    })
    .exactOptional(),
  healing: z
    .int()
    .min(-100)
    .max(100)
    .nullable()
    .meta({
      description:
        "The amount of hp gained by the attacking Pokemon, in percent of it's maximum HP.",
    })
    .exactOptional(),
  crit_rate: z
    .int()
    .min(0)
    .max(8)
    .nullable()
    .meta({ description: 'Critical hit rate bonus.' })
    .exactOptional(),
  ailment_chance: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({ description: 'The likelihood this attack will cause an ailment.' })
    .exactOptional(),
  flinch_chance: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({ description: 'The likelihood this attack will cause the target Pokémon to flinch.' })
    .exactOptional(),
  stat_chance: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({
      description: 'The likelihood this attack will cause a stat change in the target Pokémon.',
    })
    .exactOptional(),
})

export type MoveMeta = z.infer<typeof MoveMetaSchema>

export const MoveNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveName = z.infer<typeof MoveNameSchema>

export const MoveMetaStatChangeSchema = z.object({
  change: z.int().min(-6).max(6).meta({ description: 'The amount of change.' }),
  stat: StatSummarySchema.meta({ description: 'The stat being affected.' }),
})

export type MoveMetaStatChange = z.infer<typeof MoveMetaStatChangeSchema>

export const SuperContestEffectSummarySchema = z.object({
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type SuperContestEffectSummary = z.infer<typeof SuperContestEffectSummarySchema>

export const MoveTargetSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveTargetSummary = z.infer<typeof MoveTargetSummarySchema>

export const MoveFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .meta({ description: 'The localized flavor text for an api resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group that uses this flavor text.',
  }),
})

export type MoveFlavorText = z.infer<typeof MoveFlavorTextSchema>

export const MoveDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  accuracy: z
    .int()
    .min(0)
    .max(100)
    .nullable()
    .meta({ description: 'The percent value of how likely this move is to be successful.' })
    .exactOptional(),
  effect_chance: z
    .int()
    .nullable()
    .meta({ description: 'The percent value of how likely it is this moves effect will happen.' }),
  pp: z
    .int()
    .min(0)
    .max(40)
    .nullable()
    .meta({ description: 'Power points. The number of times this move can be used.' })
    .exactOptional(),
  priority: z
    .int()
    .min(-8)
    .max(8)
    .nullable()
    .meta({
      description:
        'A value between -8 and 8. Sets the order in which moves are executed during battle. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Priority) for greater detail.',
    })
    .exactOptional(),
  power: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The base power of this move, or null if it has no fixed base power.' })
    .exactOptional(),
  contest_combos: z
    .xor([MoveCombosSchema, z.null()])
    .meta({
      description: 'A detail of normal and super contest combos that require this move.',
      readOnly: true,
    }),
  contest_type: z
    .xor([ContestTypeSummarySchema, z.null()])
    .meta({ description: 'The type of appeal this move gives a Pokémon when used in a contest.' }),
  contest_effect: z
    .xor([ContestEffectSummarySchema, z.null()])
    .meta({ description: 'The effect the move has when used in a contest.' }),
  damage_class: MoveDamageClassSummarySchema.meta({
    description: 'The type of damage the move inflicts on the target, e.g. physical.',
  }),
  effect_entries: z
    .array(MoveEffectEffectTextSchema)
    .meta({
      description: 'The effect of this move listed in different languages.',
      readOnly: true,
    }),
  effect_changes: z
    .array(MoveEffectChangeSchema)
    .meta({
      description:
        'The list of previous effects this move has had across version groups of the games.',
      readOnly: true,
    }),
  generation: GenerationSummarySchema.meta({
    description: 'The generation in which this move was introduced.',
  }),
  meta: z
    .xor([MoveMetaSchema, z.null()])
    .meta({ description: 'Metadata about this move', readOnly: true }),
  names: z
    .array(MoveNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  past_values: z
    .array(MoveChangeSchema)
    .meta({
      description: 'A list of move resource value changes across version groups of the game.',
      readOnly: true,
    }),
  stat_changes: z
    .array(MoveMetaStatChangeSchema)
    .meta({
      description: 'A list of stats this moves effects and how much it effects them.',
      readOnly: true,
    }),
  super_contest_effect: z
    .xor([SuperContestEffectSummarySchema, z.null()])
    .meta({ description: 'The effect the move has when used in a super contest.' }),
  target: MoveTargetSummarySchema.meta({
    description: 'The type of target that will receive the effects of the attack.',
  }),
  type: TypeSummarySchema.meta({ description: 'The elemental type of this move.' }),
  machines: z
    .array(ItemMachineSchema)
    .meta({ description: 'A list of the machines that teach this move.', readOnly: true }),
  flavor_text_entries: z
    .array(MoveFlavorTextSchema)
    .meta({
      description: 'The flavor text of this move listed in different languages.',
      readOnly: true,
    }),
  learned_by_pokemon: z
    .array(PokemonSummarySchema)
    .meta({ description: 'List of Pokemon that can learn the move', readOnly: true }),
})

export type MoveDetail = z.infer<typeof MoveDetailSchema>

export const MoveLearnMethodDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveLearnMethodDescription = z.infer<typeof MoveLearnMethodDescriptionSchema>

export const MoveLearnMethodNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveLearnMethodName = z.infer<typeof MoveLearnMethodNameSchema>

export const MoveLearnMethodDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(MoveLearnMethodNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  descriptions: z
    .array(MoveLearnMethodDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  version_groups: z
    .array(VersionGroupSummarySchema)
    .meta({
      description: 'A list of version groups where moves can be learned through this method.',
      readOnly: true,
    }),
})

export type MoveLearnMethodDetail = z.infer<typeof MoveLearnMethodDetailSchema>

export const MoveLearnMethodSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type MoveLearnMethodSummary = z.infer<typeof MoveLearnMethodSummarySchema>

export const MoveMetaAilmentNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveMetaAilmentName = z.infer<typeof MoveMetaAilmentNameSchema>

export const MoveMetaAilmentDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  moves: z
    .array(MoveSummarySchema)
    .meta({ description: 'A list of moves that cause this ailment.', readOnly: true }),
  names: z
    .array(MoveMetaAilmentNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type MoveMetaAilmentDetail = z.infer<typeof MoveMetaAilmentDetailSchema>

export const MoveMetaCategoryDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveMetaCategoryDescription = z.infer<typeof MoveMetaCategoryDescriptionSchema>

export const MoveMetaCategoryDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  descriptions: z
    .array(MoveMetaCategoryDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  moves: z
    .array(MoveSummarySchema)
    .meta({ description: 'A list of moves that fall into this category.', readOnly: true }),
})

export type MoveMetaCategoryDetail = z.infer<typeof MoveMetaCategoryDetailSchema>

export const MoveStatChangeSchema = z.object({
  change: z
    .int()
    .min(-6)
    .max(6)
    .meta({ description: 'The maximum amount of change to the referenced stat.' }),
  move: MoveSummarySchema.meta({ description: 'The move causing the change.' }),
})

export type MoveStatChange = z.infer<typeof MoveStatChangeSchema>

export const MoveTargetDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveTargetDescription = z.infer<typeof MoveTargetDescriptionSchema>

export const MoveTargetNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type MoveTargetName = z.infer<typeof MoveTargetNameSchema>

export const MoveTargetDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  descriptions: z
    .array(MoveTargetDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  moves: z
    .array(MoveSummarySchema)
    .meta({
      description: 'A list of moves that that are directed at this target.',
      readOnly: true,
    }),
  names: z
    .array(MoveTargetNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type MoveTargetDetail = z.infer<typeof MoveTargetDetailSchema>

export const NatureBattleStylePreferenceSchema = z.object({
  low_hp_preference: z
    .int()
    .min(0)
    .max(100)
    .meta({ description: 'Chance of using the move, in percent, if HP is under one half.' }),
  high_hp_preference: z
    .int()
    .min(0)
    .max(100)
    .meta({ description: 'Chance of using the move, in percent, if HP is over one half.' }),
  move_battle_style: MoveBattleStyleSummarySchema.meta({ description: 'The move battle style.' }),
})

export type NatureBattleStylePreference = z.infer<typeof NatureBattleStylePreferenceSchema>

export const PokeathlonStatSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokeathlonStatSummary = z.infer<typeof PokeathlonStatSummarySchema>

export const NaturePokeathlonStatSchema = z.object({
  max_change: z.int().min(-2).max(2).meta({ description: 'The amount of change.' }),
  pokeathlon_stat: PokeathlonStatSummarySchema.meta({ description: 'The stat being affected.' }),
})

export type NaturePokeathlonStat = z.infer<typeof NaturePokeathlonStatSchema>

export const NatureNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type NatureName = z.infer<typeof NatureNameSchema>

export const NatureDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  decreased_stat: z
    .xor([StatSummarySchema, z.null()])
    .meta({ description: 'The stat decreased by 10% in Pokémon with this nature.' }),
  increased_stat: z
    .xor([StatSummarySchema, z.null()])
    .meta({ description: 'The stat increased by 10% in Pokémon with this nature.' }),
  likes_flavor: z
    .xor([BerryFlavorSummarySchema, z.null()])
    .meta({ description: 'The flavor liked by Pokémon with this nature.' }),
  hates_flavor: z
    .xor([BerryFlavorSummarySchema, z.null()])
    .meta({ description: 'The flavor hated by Pokémon with this nature.' }),
  pokeathlon_stat_changes: z
    .array(NaturePokeathlonStatSchema)
    .meta({
      description: 'A list of Pokéathlon stats this nature effects and how much it effects them.',
      readOnly: true,
    }),
  move_battle_style_preferences: z
    .array(NatureBattleStylePreferenceSchema)
    .meta({
      description:
        'A list of battle styles and how likely a Pokémon with this nature is to use them in the Battle Palace or Battle Tent.',
      readOnly: true,
    }),
  names: z
    .array(NatureNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type NatureDetail = z.infer<typeof NatureDetailSchema>

export const PaginatedAbilitySummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/ability/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/ability/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(AbilitySummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedAbilitySummaryList = z.infer<typeof PaginatedAbilitySummaryListSchema>

export const PaginatedBerryFirmnessSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/berry-firmness/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(BerryFirmnessSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedBerryFirmnessSummaryList = z.infer<
  typeof PaginatedBerryFirmnessSummaryListSchema
>

export const PaginatedBerryFlavorSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/berry-flavor/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(BerryFlavorSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedBerryFlavorSummaryList = z.infer<typeof PaginatedBerryFlavorSummaryListSchema>

export const PaginatedBerrySummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/berry/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/berry/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(BerrySummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedBerrySummaryList = z.infer<typeof PaginatedBerrySummaryListSchema>

export const PaginatedCharacteristicSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/characteristic/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/characteristic/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(CharacteristicSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedCharacteristicSummaryList = z.infer<
  typeof PaginatedCharacteristicSummaryListSchema
>

export const PaginatedContestEffectSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/contest-effect/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ContestEffectSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedContestEffectSummaryList = z.infer<
  typeof PaginatedContestEffectSummaryListSchema
>

export const PaginatedContestTypeSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/contest-type/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/contest-type/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ContestTypeSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedContestTypeSummaryList = z.infer<typeof PaginatedContestTypeSummaryListSchema>

export const PaginatedCurrencySummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/currency/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/currency/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(CurrencySummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedCurrencySummaryList = z.infer<typeof PaginatedCurrencySummaryListSchema>

export const PaginatedEggGroupSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/egg-group/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/egg-group/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EggGroupSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEggGroupSummaryList = z.infer<typeof PaginatedEggGroupSummaryListSchema>

export const PaginatedEncounterConditionSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/encounter-condition/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EncounterConditionSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEncounterConditionSummaryList = z.infer<
  typeof PaginatedEncounterConditionSummaryListSchema
>

export const PaginatedEncounterConditionValueSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/encounter-condition-value/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EncounterConditionValueSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEncounterConditionValueSummaryList = z.infer<
  typeof PaginatedEncounterConditionValueSummaryListSchema
>

export const PaginatedEncounterMethodSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/encounter-method/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EncounterMethodSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEncounterMethodSummaryList = z.infer<
  typeof PaginatedEncounterMethodSummaryListSchema
>

export const PaginatedEvolutionChainSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/evolution-chain/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EvolutionChainSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEvolutionChainSummaryList = z.infer<
  typeof PaginatedEvolutionChainSummaryListSchema
>

export const PaginatedEvolutionTriggerSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/evolution-trigger/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EvolutionTriggerSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEvolutionTriggerSummaryList = z.infer<
  typeof PaginatedEvolutionTriggerSummaryListSchema
>

export const PaginatedEvolutionVariableSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/evolution-variable/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(EvolutionVariableSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedEvolutionVariableSummaryList = z.infer<
  typeof PaginatedEvolutionVariableSummaryListSchema
>

export const PaginatedGenderSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/gender/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/gender/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(GenderSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedGenderSummaryList = z.infer<typeof PaginatedGenderSummaryListSchema>

export const PaginatedGenerationSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/generation/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/generation/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(GenerationSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedGenerationSummaryList = z.infer<typeof PaginatedGenerationSummaryListSchema>

export const PaginatedGrowthRateSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/growth-rate/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(GrowthRateSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedGrowthRateSummaryList = z.infer<typeof PaginatedGrowthRateSummaryListSchema>

export const PaginatedItemAttributeSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/item-attribute/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ItemAttributeSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedItemAttributeSummaryList = z.infer<
  typeof PaginatedItemAttributeSummaryListSchema
>

export const PaginatedItemCategorySummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/item-category/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/item-category/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ItemCategorySummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedItemCategorySummaryList = z.infer<
  typeof PaginatedItemCategorySummaryListSchema
>

export const PaginatedItemFlingEffectSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/item-fling-effect/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ItemFlingEffectSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedItemFlingEffectSummaryList = z.infer<
  typeof PaginatedItemFlingEffectSummaryListSchema
>

export const PaginatedItemPocketSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/item-pocket/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ItemPocketSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedItemPocketSummaryList = z.infer<typeof PaginatedItemPocketSummaryListSchema>

export const PaginatedItemSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/item/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/item/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(ItemSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedItemSummaryList = z.infer<typeof PaginatedItemSummaryListSchema>

export const PaginatedLanguageSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/language/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/language/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(LanguageSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedLanguageSummaryList = z.infer<typeof PaginatedLanguageSummaryListSchema>

export const PaginatedLocationAreaSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/location-area/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/location-area/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(LocationAreaSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedLocationAreaSummaryList = z.infer<
  typeof PaginatedLocationAreaSummaryListSchema
>

export const PaginatedLocationSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/location/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/location/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(LocationSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedLocationSummaryList = z.infer<typeof PaginatedLocationSummaryListSchema>

export const PaginatedMachineSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/machine/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/machine/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MachineSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMachineSummaryList = z.infer<typeof PaginatedMachineSummaryListSchema>

export const PaginatedMoveBattleStyleSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-battle-style/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveBattleStyleSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveBattleStyleSummaryList = z.infer<
  typeof PaginatedMoveBattleStyleSummaryListSchema
>

export const PaginatedMoveDamageClassSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-damage-class/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveDamageClassSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveDamageClassSummaryList = z.infer<
  typeof PaginatedMoveDamageClassSummaryListSchema
>

export const PaginatedMoveLearnMethodSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-learn-method/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveLearnMethodSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveLearnMethodSummaryList = z.infer<
  typeof PaginatedMoveLearnMethodSummaryListSchema
>

export const PaginatedMoveMetaAilmentSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-ailment/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveMetaAilmentSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveMetaAilmentSummaryList = z.infer<
  typeof PaginatedMoveMetaAilmentSummaryListSchema
>

export const PaginatedMoveMetaCategorySummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-category/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-category/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveMetaCategorySummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveMetaCategorySummaryList = z.infer<
  typeof PaginatedMoveMetaCategorySummaryListSchema
>

export const PaginatedMoveSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveSummaryList = z.infer<typeof PaginatedMoveSummaryListSchema>

export const PaginatedMoveTargetSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/move-target/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/move-target/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(MoveTargetSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedMoveTargetSummaryList = z.infer<typeof PaginatedMoveTargetSummaryListSchema>

export const PaginatedNatureSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/nature/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/nature/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(NatureSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedNatureSummaryList = z.infer<typeof PaginatedNatureSummaryListSchema>

export const PalParkAreaSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PalParkAreaSummary = z.infer<typeof PalParkAreaSummarySchema>

export const PaginatedPalParkAreaSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pal-park-area/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PalParkAreaSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPalParkAreaSummaryList = z.infer<typeof PaginatedPalParkAreaSummaryListSchema>

export const PaginatedPokeathlonStatSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokeathlon-stat/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokeathlonStatSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokeathlonStatSummaryList = z.infer<
  typeof PaginatedPokeathlonStatSummaryListSchema
>

export const PokedexSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokedexSummary = z.infer<typeof PokedexSummarySchema>

export const PaginatedPokedexSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokedex/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokedex/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokedexSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokedexSummaryList = z.infer<typeof PaginatedPokedexSummaryListSchema>

export const PokemonColorSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonColorSummary = z.infer<typeof PokemonColorSummarySchema>

export const PaginatedPokemonColorSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-color/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonColorSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonColorSummaryList = z.infer<
  typeof PaginatedPokemonColorSummaryListSchema
>

export const PaginatedPokemonFormSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-form/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonFormSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonFormSummaryList = z.infer<typeof PaginatedPokemonFormSummaryListSchema>

export const PokemonHabitatSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonHabitatSummary = z.infer<typeof PokemonHabitatSummarySchema>

export const PaginatedPokemonHabitatSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-habitat/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonHabitatSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonHabitatSummaryList = z.infer<
  typeof PaginatedPokemonHabitatSummaryListSchema
>

export const PokemonShapeSummarySchema = z.object({
  name: z.string().max(200).meta({ description: 'The name of the referenced resource.' }),
  url: z.url().meta({ description: 'The URL of the referenced resource.', readOnly: true }),
})

export type PokemonShapeSummary = z.infer<typeof PokemonShapeSummarySchema>

export const PaginatedPokemonShapeSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-shape/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonShapeSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonShapeSummaryList = z.infer<
  typeof PaginatedPokemonShapeSummaryListSchema
>

export const PaginatedPokemonSpeciesSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon-species/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonSpeciesSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonSpeciesSummaryList = z.infer<
  typeof PaginatedPokemonSpeciesSummaryListSchema
>

export const PaginatedPokemonSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/pokemon/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/pokemon/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(PokemonSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedPokemonSummaryList = z.infer<typeof PaginatedPokemonSummaryListSchema>

export const PaginatedRegionSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/region/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/region/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(RegionSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedRegionSummaryList = z.infer<typeof PaginatedRegionSummaryListSchema>

export const PaginatedStatSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/stat/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/stat/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(StatSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedStatSummaryList = z.infer<typeof PaginatedStatSummaryListSchema>

export const PaginatedSuperContestEffectSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/super-contest-effect/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(SuperContestEffectSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedSuperContestEffectSummaryList = z.infer<
  typeof PaginatedSuperContestEffectSummaryListSchema
>

export const PaginatedTypeSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/type/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/type/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedTypeSummaryList = z.infer<typeof PaginatedTypeSummaryListSchema>

export const PaginatedVersionGroupSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/version-group/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/version-group/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(VersionGroupSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedVersionGroupSummaryList = z.infer<
  typeof PaginatedVersionGroupSummaryListSchema
>

export const PaginatedVersionSummaryListSchema = z.object({
  count: z
    .int()
    .meta({
      description: 'The total number of resources available from this API.',
      examples: [100],
    }),
  next: z
    .url()
    .nullable()
    .meta({
      description: 'The URL for the next page in the list, or null if there is no next page.',
      examples: ['https://pokeapi.co/api/v2/version/?offset=40&limit=20'],
    })
    .exactOptional(),
  previous: z
    .url()
    .nullable()
    .meta({
      description:
        'The URL for the previous page in the list, or null if there is no previous page.',
      examples: ['https://pokeapi.co/api/v2/version/?offset=0&limit=20'],
    })
    .exactOptional(),
  results: z
    .array(VersionSummarySchema)
    .meta({ description: 'A list of API resources on this page.' }),
})

export type PaginatedVersionSummaryList = z.infer<typeof PaginatedVersionSummaryListSchema>

export const PalParkAreaNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PalParkAreaName = z.infer<typeof PalParkAreaNameSchema>

export const PalParkEncounterSchema = z.object({
  base_score: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The base score given to the player when this Pokémon is caught during a pal park run.',
    })
    .exactOptional(),
  rate: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'The base rate for encountering this Pokémon in this pal park area.' }),
  pokemon_species: PokemonSpeciesSummarySchema.meta({
    description: 'The Pokémon species being encountered.',
  }),
})

export type PalParkEncounter = z.infer<typeof PalParkEncounterSchema>

export const PalParkAreaDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(PalParkAreaNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_encounters: z
    .array(PalParkEncounterSchema)
    .meta({
      description: 'A list of Pokémon encountered in thi pal park area along with details.',
      readOnly: true,
    }),
})

export type PalParkAreaDetail = z.infer<typeof PalParkAreaDetailSchema>

export const PokeapiMetaResponseSchema = z.object({
  deploy_date: z
    .string()
    .nullable()
    .meta({ description: 'The deployment time as a Unix timestamp string.' }),
  hash: z
    .string()
    .nullable()
    .meta({ description: 'The source commit hash used for this deployment.' }),
  tag: z
    .string()
    .nullable()
    .meta({ description: 'The deployment tag, or null if the deployment has no tag.' }),
})

export type PokeapiMetaResponse = z.infer<typeof PokeapiMetaResponseSchema>

export const PokeathlonStatAffectingNatureSchema = z.object({
  max_change: z
    .int()
    .min(-2)
    .max(2)
    .meta({ description: 'The maximum amount of change to the referenced Pokéathlon stat.' }),
  nature: NatureSummarySchema.meta({ description: 'The nature causing the change.' }),
})

export type PokeathlonStatAffectingNature = z.infer<typeof PokeathlonStatAffectingNatureSchema>

export const PokeathlonStatAffectingNaturesSchema = z.object({
  increase: z
    .array(PokeathlonStatAffectingNatureSchema)
    .meta({ description: 'A list of natures and how they change the referenced Pokéathlon stat.' }),
  decrease: z
    .array(PokeathlonStatAffectingNatureSchema)
    .meta({ description: 'A list of natures and how they change the referenced Pokéathlon stat.' }),
})

export type PokeathlonStatAffectingNatures = z.infer<typeof PokeathlonStatAffectingNaturesSchema>

export const PokeathlonStatNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokeathlonStatName = z.infer<typeof PokeathlonStatNameSchema>

export const PokeathlonStatDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  affecting_natures: PokeathlonStatAffectingNaturesSchema.meta({
    description: 'A detail of natures which affect this Pokéathlon stat positively or negatively.',
    readOnly: true,
  }),
  names: z
    .array(PokeathlonStatNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type PokeathlonStatDetail = z.infer<typeof PokeathlonStatDetailSchema>

export const PokedexDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokedexDescription = z.infer<typeof PokedexDescriptionSchema>

export const PokedexNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokedexName = z.infer<typeof PokedexNameSchema>

export const PokemonDexNumberSchema = z.object({
  entry_number: z
    .int()
    .meta({ description: 'The index of this Pokémon species entry within the Pokédex.' }),
  pokemon_species: PokemonSpeciesSummarySchema.meta({
    description: 'The Pokémon species being encountered.',
  }),
})

export type PokemonDexNumber = z.infer<typeof PokemonDexNumberSchema>

export const PokedexDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  is_main_series: z
    .boolean()
    .meta({
      description: 'Whether or not this Pokédex originated in the main series of the video games.',
    })
    .exactOptional(),
  descriptions: z
    .array(PokedexDescriptionSchema)
    .meta({
      description: 'The description of this resource listed in different languages.',
      readOnly: true,
    }),
  names: z
    .array(PokedexNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_entries: z
    .array(PokemonDexNumberSchema)
    .meta({
      description: 'A list of Pokémon catalogued in this Pokédex and their indexes.',
      readOnly: true,
    }),
  region: z
    .xor([RegionSummarySchema, z.null()])
    .meta({ description: 'The region this Pokédex catalogues Pokémon for.' }),
  version_groups: z
    .array(VersionGroupSummarySchema)
    .meta({ description: 'A list of version groups this Pokédex is relevant to.', readOnly: true }),
})

export type PokedexDetail = z.infer<typeof PokedexDetailSchema>

export const PokemonAbilitySchema = z.object({
  is_hidden: z
    .boolean()
    .meta({ description: 'Whether or not this is a hidden ability.' })
    .exactOptional(),
  slot: z
    .int()
    .min(1)
    .max(3)
    .meta({ description: 'The slot this ability occupies in this Pokémon species.' }),
  ability: AbilitySummarySchema.meta({ description: 'The ability the Pokémon may have.' }),
})

export type PokemonAbility = z.infer<typeof PokemonAbilitySchema>

export const PokemonAbilityPastSchema = z.object({
  is_hidden: z
    .boolean()
    .meta({ description: 'Whether or not this is a hidden ability.' })
    .exactOptional(),
  slot: z
    .int()
    .min(1)
    .max(3)
    .meta({ description: 'The slot this ability occupies in this Pokémon species.' }),
  ability: z
    .xor([AbilitySummarySchema, z.null()])
    .meta({ description: 'The ability the Pokémon may have.' }),
})

export type PokemonAbilityPast = z.infer<typeof PokemonAbilityPastSchema>

export const PokemonColorNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonColorName = z.infer<typeof PokemonColorNameSchema>

export const PokemonColorDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(PokemonColorNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({ description: 'A list of the Pokémon species that have this color.', readOnly: true }),
})

export type PokemonColorDetail = z.infer<typeof PokemonColorDetailSchema>

export const PokemonCriesSchema = z.object({
  latest: z
    .string()
    .nullable()
    .meta({ description: "The latest depiction of this Pokémon's cry." }),
  legacy: z
    .string()
    .nullable()
    .meta({ description: "The legacy depiction of this Pokémon's cry." }),
})

export type PokemonCries = z.infer<typeof PokemonCriesSchema>

export const PokemonPastAbilitySchema = z.object({
  abilities: z
    .array(PokemonAbilityPastSchema)
    .meta({
      description:
        'The abilities the referenced pokémon had up to and including the listed generation. If null, the slot was previously empty.',
    }),
  generation: GenerationSummarySchema.meta({
    description: 'The last generation in which the referenced pokémon had the listed abilities.',
  }),
})

export type PokemonPastAbility = z.infer<typeof PokemonPastAbilitySchema>

export const PokemonGameIndexSchema = z.object({
  game_index: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The internal id of an API resource within game data.' }),
  version: VersionSummarySchema.meta({ description: 'The version relevent to this game index.' }),
})

export type PokemonGameIndex = z.infer<typeof PokemonGameIndexSchema>

export const PokemonHeldItemSummarySchema = z.object({
  item: ItemSummarySchema.meta({ description: 'The item the referenced Pokémon holds.' }),
  version_details: z
    .array(PokemonHeldItemVersionSchema)
    .meta({ description: 'The details of the different versions in which the item is held.' }),
})

export type PokemonHeldItemSummary = z.infer<typeof PokemonHeldItemSummarySchema>

export const PokemonMoveVersionGroupSchema = z.object({
  level_learned_at: z.int().meta({ description: 'The minimum level to learn the move.' }),
  move_learn_method: MoveLearnMethodSummarySchema.meta({
    description: 'The method by which the move is learned.',
  }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group in which the move is learned.',
  }),
  order: z
    .int()
    .nullable()
    .meta({
      description:
        'Order by which the pokemon will learn the move. A newly learnt move will replace the move with lowest order.',
    })
    .exactOptional(),
  enhancement_level: z
    .int()
    .nullable()
    .meta({
      description:
        'The level at which move styles unlock in Pokémon Legends: Arceus or Plus Moves unlock in Pokémon Legends: Z-A. Null when no natural unlock level is recorded.',
    })
    .exactOptional(),
})

export type PokemonMoveVersionGroup = z.infer<typeof PokemonMoveVersionGroupSchema>

export const PokemonMoveSchema = z.object({
  move: MoveSummarySchema.meta({ description: 'The move the Pokémon can learn.' }),
  version_group_details: z
    .array(PokemonMoveVersionGroupSchema)
    .meta({ description: 'The details of the version in which the Pokémon can learn the move.' }),
})

export type PokemonMove = z.infer<typeof PokemonMoveSchema>

export const PokemonSpritesOtherDreamWorldSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL of the default Pokémon Dream World front image, or null if unavailable.',
    }),
  front_female: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the female Pokémon Dream World front image, or null if unavailable.',
    }),
})

export type PokemonSpritesOtherDreamWorld = z.infer<typeof PokemonSpritesOtherDreamWorldSchema>

export const PokemonSpritesOtherHomeSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the default Pokémon HOME front image, or null if unavailable.',
    }),
  front_female: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the female Pokémon HOME front image, or null if unavailable.',
    }),
  front_shiny: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the shiny Pokémon HOME front image, or null if unavailable.',
    }),
  front_shiny_female: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the shiny female Pokémon HOME front image, or null if unavailable.',
    }),
})

export type PokemonSpritesOtherHome = z.infer<typeof PokemonSpritesOtherHomeSchema>

export const PokemonSpritesOtherShowdownSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the default Pokémon Showdown front image, or null if unavailable.',
    }),
  front_female: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the female Pokémon Showdown front image, or null if unavailable.',
    }),
  front_shiny: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the shiny Pokémon Showdown front image, or null if unavailable.',
    }),
  front_shiny_female: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL of the shiny female Pokémon Showdown front image, or null if unavailable.',
    }),
  back_default: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the default Pokémon Showdown back image, or null if unavailable.',
    }),
  back_female: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the female Pokémon Showdown back image, or null if unavailable.',
    }),
  back_shiny: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the shiny Pokémon Showdown back image, or null if unavailable.',
    }),
  back_shiny_female: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL of the shiny female Pokémon Showdown back image, or null if unavailable.',
    }),
})

export type PokemonSpritesOtherShowdown = z.infer<typeof PokemonSpritesOtherShowdownSchema>

export const PokemonSpritesOtherOfficialArtworkSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({
      description: 'The URL of the default front official artwork, or null if unavailable.',
    }),
  front_shiny: z
    .string()
    .nullable()
    .meta({ description: 'The URL of the shiny front official artwork, or null if unavailable.' }),
  versions: z
    .record(z.string(), z.record(z.string(), z.any()))
    .meta({
      description:
        'Additional official artwork grouped by version. Available keys vary by resource.',
    })
    .exactOptional(),
})

export type PokemonSpritesOtherOfficialArtwork = z.infer<
  typeof PokemonSpritesOtherOfficialArtworkSchema
>

export const PokemonSpritesOtherSchema = z.object({
  dream_world: PokemonSpritesOtherDreamWorldSchema.meta({
    description: 'Pokémon Dream World artwork URLs.',
  }).exactOptional(),
  home: PokemonSpritesOtherHomeSchema.meta({
    description: 'Pokémon HOME sprite URLs.',
  }).exactOptional(),
  showdown: PokemonSpritesOtherShowdownSchema.meta({
    description: 'Pokémon Showdown sprite URLs.',
  }).exactOptional(),
  'official-artwork': PokemonSpritesOtherOfficialArtworkSchema.meta({
    description:
      'Official Pokémon artwork URLs, including shiny artwork and version-specific variants.',
  }).exactOptional(),
})

export type PokemonSpritesOther = z.infer<typeof PokemonSpritesOtherSchema>

export const PokemonSpritesSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({ description: 'The default depiction of this Pokémon from the front in battle.' }),
  front_shiny: z
    .string()
    .nullable()
    .meta({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
  front_female: z
    .string()
    .nullable()
    .meta({ description: 'The female depiction of this Pokémon from the front in battle.' }),
  front_shiny_female: z
    .string()
    .nullable()
    .meta({ description: 'The shiny female depiction of this Pokémon from the front in battle.' }),
  back_default: z
    .string()
    .nullable()
    .meta({ description: 'The default depiction of this Pokémon from the back in battle.' }),
  back_shiny: z
    .string()
    .nullable()
    .meta({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
  back_female: z
    .string()
    .nullable()
    .meta({ description: 'The female depiction of this Pokémon from the back in battle.' }),
  back_shiny_female: z
    .string()
    .nullable()
    .meta({ description: 'The shiny female depiction of this Pokémon from the back in battle.' }),
  other: PokemonSpritesOtherSchema.meta({
    description:
      'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
  }).exactOptional(),
  versions: z
    .record(z.string(), z.record(z.string(), z.any()))
    .meta({
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    })
    .exactOptional(),
})

export type PokemonSprites = z.infer<typeof PokemonSpritesSchema>

export const PokemonStatSchema = z.object({
  base_stat: z.int().min(1).max(255).meta({ description: 'The base value of the stat.' }),
  effort: z
    .int()
    .min(0)
    .max(255)
    .meta({ description: 'The effort points (EV) the Pokémon has in the stat.' }),
  stat: StatSummarySchema.meta({ description: 'The stat the Pokémon has.' }),
})

export type PokemonStat = z.infer<typeof PokemonStatSchema>

export const PokemonPastStatSchema = z.object({
  generation: GenerationSummarySchema.meta({
    description: 'The last generation in which the referenced pokémon had the listed stats.',
  }),
  stats: z
    .array(PokemonStatSchema)
    .meta({ description: 'The stat the Pokémon had up to and including the listed generation.' }),
})

export type PokemonPastStat = z.infer<typeof PokemonPastStatSchema>

export const PokemonTypeSchema = z.object({
  slot: z.int().min(1).max(2).meta({ description: "The order the Pokémon's types are listed in." }),
  type: TypeSummarySchema.meta({ description: 'The type the referenced Pokémon has.' }),
})

export type PokemonType = z.infer<typeof PokemonTypeSchema>

export const PokemonPastTypeSchema = z.object({
  generation: GenerationSummarySchema.meta({
    description: 'The last generation in which the referenced pokémon had the listed types.',
  }),
  types: z
    .array(PokemonTypeSchema)
    .meta({
      description:
        'The types the referenced pokémon had up to and including the listed generation.',
    }),
})

export type PokemonPastType = z.infer<typeof PokemonPastTypeSchema>

export const PokemonDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  base_experience: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The base experience gained for defeating this Pokémon.' })
    .exactOptional(),
  height: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The height of this Pokémon in decimetres.' })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'Set for exactly one Pokémon used as the default for each species.' })
    .exactOptional(),
  order: z
    .int()
    .min(-1)
    .max(32767)
    .nullable()
    .meta({
      description:
        'Order for sorting. Almost national order, except families are grouped together.',
    })
    .exactOptional(),
  weight: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: 'The weight of this Pokémon in hectograms.' })
    .exactOptional(),
  abilities: z
    .array(PokemonAbilitySchema)
    .meta({
      description: 'A list of abilities this Pokémon could potentially have.',
      readOnly: true,
    }),
  past_abilities: z
    .array(PokemonPastAbilitySchema)
    .meta({
      description: 'A list of details showing abilities this pokémon had in previous generations',
      readOnly: true,
    }),
  forms: z
    .array(PokemonFormSummarySchema)
    .meta({ description: 'A list of forms this Pokémon can take on.', readOnly: true }),
  game_indices: z
    .array(PokemonGameIndexSchema)
    .meta({
      description: 'A list of game indices relevent to Pokémon item by generation.',
      readOnly: true,
    }),
  held_items: z
    .array(PokemonHeldItemSummarySchema)
    .meta({
      description: 'A list of items this Pokémon may be holding when encountered.',
      readOnly: true,
    }),
  location_area_encounters: z
    .string()
    .meta({
      description:
        'A link to a list of location areas, as well as encounter details pertaining to specific versions.',
      readOnly: true,
    }),
  moves: z
    .array(PokemonMoveSchema)
    .meta({
      description:
        'A list of moves along with learn methods and level details pertaining to specific version groups.',
      readOnly: true,
    }),
  species: PokemonSpeciesSummarySchema.meta({
    description: 'The species this Pokémon belongs to.',
  }),
  sprites: PokemonSpritesSchema.meta({
    description:
      "A set of sprites used to depict this Pokémon in the game. A visual representation of the various sprites can be found at <a href='https://github.com/PokeAPI/sprites#sprites'>PokeAPI/sprites</a>",
    readOnly: true,
  }),
  cries: PokemonCriesSchema.meta({
    description:
      "A set of cries used to depict this Pokémon in the game. A visual representation of the various cries can be found at <a href='https://github.com/PokeAPI/cries#cries'>PokeAPI/cries</a>",
    readOnly: true,
  }),
  stats: z
    .array(PokemonStatSchema)
    .meta({ description: 'A list of base stat values for this Pokémon.', readOnly: true }),
  past_stats: z
    .array(PokemonPastStatSchema)
    .meta({
      description: 'A list of details showing stats this pokémon had in previous generations',
      readOnly: true,
    }),
  types: z
    .array(PokemonTypeSchema)
    .meta({ description: 'A list of details showing types this Pokémon has.', readOnly: true }),
  past_types: z
    .array(PokemonPastTypeSchema)
    .meta({
      description: 'A list of details showing types this pokémon had in previous generations',
      readOnly: true,
    }),
})

export type PokemonDetail = z.infer<typeof PokemonDetailSchema>

export const PokemonDexEntrySchema = z.object({
  entry_number: z.int().meta({ description: 'The index number within the Pokédex.' }),
  pokedex: PokedexSummarySchema.meta({
    description: 'The Pokédex the referenced Pokémon species can be found in.',
  }),
})

export type PokemonDexEntry = z.infer<typeof PokemonDexEntrySchema>

export const PokemonEncounterDetailResponseSchema = z.object({
  chance: z.int().meta({ description: 'Percent chance that this encounter will occur.' }),
  condition_values: z
    .array(EncounterConditionValueSummarySchema)
    .meta({
      description: 'A list of condition values that must be in effect for this encounter to occur.',
    }),
  max_level: z
    .int()
    .meta({ description: 'The highest level the Pokémon could be encountered at.' }),
  method: EncounterMethodSummarySchema.meta({
    description: 'The method by which this encounter happens.',
  }),
  min_level: z.int().meta({ description: 'The lowest level the Pokémon could be encountered at.' }),
})

export type PokemonEncounterDetailResponse = z.infer<typeof PokemonEncounterDetailResponseSchema>

export const PokemonEncounterVersionDetailResponseSchema = z.object({
  version: VersionSummarySchema.meta({
    description: 'The game version this encounter happens in.',
  }),
  max_chance: z.int().meta({ description: 'The total percentage of all encounter potential.' }),
  encounter_details: z
    .array(PokemonEncounterDetailResponseSchema)
    .meta({ description: 'A list of encounters and their specifics.' }),
})

export type PokemonEncounterVersionDetailResponse = z.infer<
  typeof PokemonEncounterVersionDetailResponseSchema
>

export const PokemonEncounterResponseSchema = z.object({
  location_area: LocationAreaSummarySchema.meta({
    description: 'The location area the referenced Pokémon can be encountered in.',
  }),
  version_details: z
    .array(PokemonEncounterVersionDetailResponseSchema)
    .meta({
      description:
        'A list of versions and encounters with the referenced Pokémon that might happen.',
    }),
})

export type PokemonEncounterResponse = z.infer<typeof PokemonEncounterResponseSchema>

export const PokemonFormSpritesSchema = z.object({
  front_default: z
    .string()
    .nullable()
    .meta({ description: 'The default depiction of this Pokémon from the front in battle.' }),
  front_shiny: z
    .string()
    .nullable()
    .meta({ description: 'The shiny depiction of this Pokémon from the front in battle.' }),
  front_female: z
    .string()
    .nullable()
    .meta({ description: 'The female depiction of this Pokémon from the front in battle.' }),
  front_shiny_female: z
    .string()
    .nullable()
    .meta({ description: 'The shiny female depiction of this Pokémon from the front in battle.' }),
  back_default: z
    .string()
    .nullable()
    .meta({ description: 'The default depiction of this Pokémon from the back in battle.' }),
  back_shiny: z
    .string()
    .nullable()
    .meta({ description: 'The shiny depiction of this Pokémon from the back in battle.' }),
  back_female: z
    .string()
    .nullable()
    .meta({ description: 'The female depiction of this Pokémon from the back in battle.' }),
  back_shiny_female: z
    .string()
    .nullable()
    .meta({ description: 'The shiny female depiction of this Pokémon from the back in battle.' }),
  other: PokemonSpritesOtherSchema.meta({
    description:
      'Additional sprites grouped by source, such as official artwork, HOME, and Showdown. Available keys vary by resource.',
  }).exactOptional(),
  versions: z
    .record(z.string(), z.record(z.string(), z.any()))
    .meta({
      description: 'Sprites grouped by generation and game. Available keys vary by resource.',
    })
    .exactOptional(),
})

export type PokemonFormSprites = z.infer<typeof PokemonFormSpritesSchema>

export const PokemonFormNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonFormName = z.infer<typeof PokemonFormNameSchema>

export const PokemonFormTypeSchema = z.object({
  slot: z.int().min(1).max(2).meta({ description: "The order the Pokémon's types are listed in." }),
  type: TypeSummarySchema.meta({ description: 'The type the referenced Form has.' }),
})

export type PokemonFormType = z.infer<typeof PokemonFormTypeSchema>

export const PokemonFormTriggerConditionSchema = z.object({
  trigger: z.string().meta({ description: 'The trigger for this form change.' }),
  name: z
    .string()
    .meta({
      description:
        'The name of the required item, ability, or move. Only present for a resource-based trigger.',
    })
    .exactOptional(),
  url: z
    .url()
    .meta({
      description:
        'The URL of the required item, ability, or move. Only present for a resource-based trigger.',
    })
    .exactOptional(),
  base_form: PokemonFormSummarySchema.meta({
    description: 'The required base form. Only present when the trigger specifies one.',
  }).exactOptional(),
})

export type PokemonFormTriggerCondition = z.infer<typeof PokemonFormTriggerConditionSchema>

export const PokemonFormFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .meta({
      description:
        "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
  version: VersionSummarySchema.meta({
    description: 'The game version this flavor text is extracted from.',
  }),
})

export type PokemonFormFlavorText = z.infer<typeof PokemonFormFlavorTextSchema>

export const PokemonFormDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  order: z
    .int()
    .min(-1)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The order in which forms should be sorted within all forms. Multiple forms may have equal order, in which case they should fall back on sorting by name.',
    })
    .exactOptional(),
  form_order: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({ description: "The order in which forms should be sorted within a species' forms." })
    .exactOptional(),
  is_default: z
    .boolean()
    .meta({ description: 'True for exactly one form used as the default for each Pokémon.' })
    .exactOptional(),
  is_battle_only: z
    .boolean()
    .meta({ description: 'Whether or not this form can only happen during battle.' })
    .exactOptional(),
  is_mega: z
    .boolean()
    .meta({ description: 'Whether or not this form requires mega evolution.' })
    .exactOptional(),
  form_name: z.string().max(30).meta({ description: 'The name of this form.' }),
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon that can take on this form.' }),
  sprites: PokemonFormSpritesSchema.meta({
    description: 'A set of sprites used to depict this Pokémon form in the game.',
    readOnly: true,
  }),
  version_group: VersionGroupSummarySchema.meta({
    description: 'The version group this Pokémon form was introduced in.',
  }),
  form_names: z
    .array(PokemonFormNameSchema)
    .meta({
      description:
        'The form specific form name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
  names: z
    .array(PokemonFormNameSchema)
    .meta({
      description:
        'The form specific full name of this Pokémon form, or empty if the form does not have a specific name.',
      readOnly: true,
    }),
  types: z
    .array(PokemonFormTypeSchema)
    .meta({
      description: 'A list of details showing types this Pokémon form has.',
      readOnly: true,
    }),
  trigger_conditions: z
    .array(PokemonFormTriggerConditionSchema)
    .meta({
      description:
        'The conditions that trigger this form. Resource names and URLs are included when the trigger requires a resource.',
      readOnly: true,
    }),
  flavor_text_entries: z
    .array(PokemonFormFlavorTextSchema)
    .meta({
      description: 'The flavor text of this form listed in different languages and versions.',
      readOnly: true,
    }),
})

export type PokemonFormDetail = z.infer<typeof PokemonFormDetailSchema>

export const PokemonHabitatNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonHabitatName = z.infer<typeof PokemonHabitatNameSchema>

export const PokemonHabitatDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  names: z
    .array(PokemonHabitatNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({
      description: 'A list of the Pokémon species that can be found in this habitat.',
      readOnly: true,
    }),
})

export type PokemonHabitatDetail = z.infer<typeof PokemonHabitatDetailSchema>

export const PokemonShapeAwesomeNameSchema = z.object({
  awesome_name: z
    .string()
    .max(30)
    .meta({
      description: 'The localized "scientific" name for an API resource in a specific language.',
    }),
  language: LanguageSummarySchema.meta({
    description: 'The language this "scientific" name is in.',
  }),
})

export type PokemonShapeAwesomeName = z.infer<typeof PokemonShapeAwesomeNameSchema>

export const PokemonShapeNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonShapeName = z.infer<typeof PokemonShapeNameSchema>

export const PokemonShapeDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  awesome_names: z
    .array(PokemonShapeAwesomeNameSchema)
    .meta({
      description: 'The "scientific" name of this Pokémon shape listed in different languages.',
      readOnly: true,
    }),
  names: z
    .array(PokemonShapeNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokemon_species: z
    .array(PokemonSpeciesSummarySchema)
    .meta({ description: 'A list of the Pokémon species that have this shape.', readOnly: true }),
})

export type PokemonShapeDetail = z.infer<typeof PokemonShapeDetailSchema>

export const PokemonSpeciesDescriptionSchema = z.object({
  description: z
    .string()
    .max(2000)
    .meta({ description: 'The localized description for an API resource in a specific language.' })
    .exactOptional(),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonSpeciesDescription = z.infer<typeof PokemonSpeciesDescriptionSchema>

export const PokemonSpeciesNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type PokemonSpeciesName = z.infer<typeof PokemonSpeciesNameSchema>

export const PokemonSpeciesPalParkEncounterSchema = z.object({
  base_score: z
    .int()
    .min(0)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The base score given to the player when the referenced Pokémon is caught during a pal park run.',
    })
    .exactOptional(),
  rate: z
    .int()
    .min(0)
    .max(32767)
    .meta({
      description: 'The base rate for encountering the referenced Pokémon in this pal park area.',
    }),
  area: PalParkAreaSummarySchema.meta({
    description: 'The pal park area where this encounter happens.',
  }),
})

export type PokemonSpeciesPalParkEncounter = z.infer<typeof PokemonSpeciesPalParkEncounterSchema>

export const PokemonSpeciesFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .meta({
      description:
        "The localized flavor text for an API resource in a specific language. Note that this text is left unprocessed as it is found in game files. This means that it contains special characters that one might want to replace with their visible decodable version. Please check out this <a href='https://github.com/veekun/pokedex/issues/218#issuecomment-339841781' >issue</a> to find out more. ",
    }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
  version: VersionSummarySchema.meta({
    description: 'The game version this flavor text is extracted from.',
  }),
})

export type PokemonSpeciesFlavorText = z.infer<typeof PokemonSpeciesFlavorTextSchema>

export const PokemonSpeciesGenusSchema = z.object({
  genus: z
    .string()
    .max(30)
    .meta({ description: 'The localized genus for the referenced Pokémon species' }),
  language: LanguageSummarySchema.meta({ description: 'The language this genus is in.' }),
})

export type PokemonSpeciesGenus = z.infer<typeof PokemonSpeciesGenusSchema>

export const PokemonSpeciesVarietySchema = z.object({
  is_default: z.boolean().meta({ description: 'Whether this variety is the default variety.' }),
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon variety.' }),
})

export type PokemonSpeciesVariety = z.infer<typeof PokemonSpeciesVarietySchema>

export const PokemonSpeciesDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  order: z
    .int()
    .min(-1)
    .max(32767)
    .nullable()
    .meta({
      description:
        'The order in which species should be sorted. Based on National Dex order, except families are grouped together and sorted by stage.',
    })
    .exactOptional(),
  gender_rate: z
    .int()
    .min(-1)
    .max(8)
    .nullable()
    .meta({
      description: 'The chance of this Pokémon being female, in eighths; or -1 for genderless.',
    })
    .exactOptional(),
  capture_rate: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description: 'The base capture rate; up to 255. The higher the number, the easier the catch.',
    })
    .exactOptional(),
  base_happiness: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        'The happiness when caught by a normal Pokéball; up to 255. The higher the number, the happier the Pokémon.',
    })
    .exactOptional(),
  is_baby: z
    .boolean()
    .meta({ description: 'Whether or not this is a baby Pokémon.' })
    .exactOptional(),
  is_legendary: z
    .boolean()
    .meta({ description: 'Whether or not this is a legendary Pokémon.' })
    .exactOptional(),
  is_mythical: z
    .boolean()
    .meta({ description: 'Whether or not this is a mythical Pokémon.' })
    .exactOptional(),
  hatch_counter: z
    .int()
    .min(0)
    .max(255)
    .nullable()
    .meta({
      description:
        "Initial hatch counter: one must walk Y × (hatch_counter + 1) steps before this Pokémon's egg hatches, unless utilizing bonuses like Flame Body's. Y varies per generation. In Generations II, III, and VII, Egg cycles are 256 steps long. In Generation IV, Egg cycles are 255 steps long. In Pokémon Brilliant Diamond and Shining Pearl, Egg cycles are also 255 steps long, but are shorter on special dates. In Generations V and VI, Egg cycles are 257 steps long. In Pokémon Sword and Shield, and in Pokémon Scarlet and Violet, Egg cycles are 128 steps long.",
    })
    .exactOptional(),
  has_gender_differences: z
    .boolean()
    .meta({ description: 'Whether or not this Pokémon has visual gender differences.' })
    .exactOptional(),
  forms_switchable: z
    .boolean()
    .meta({
      description: 'Whether or not this Pokémon has multiple forms and can switch between them.',
    })
    .exactOptional(),
  growth_rate: GrowthRateSummarySchema.meta({
    description: 'The rate at which this Pokémon species gains levels.',
  }),
  pokedex_numbers: z
    .array(PokemonDexEntrySchema)
    .meta({
      description:
        'A list of Pokedexes and the indexes reserved within them for this Pokémon species.',
      readOnly: true,
    }),
  egg_groups: z
    .array(EggGroupSummarySchema)
    .meta({
      description: 'A list of egg groups this Pokémon species is a member of.',
      readOnly: true,
    }),
  color: PokemonColorSummarySchema.meta({
    description: 'The color of this Pokémon for Pokédex search.',
  }),
  shape: PokemonShapeSummarySchema.meta({
    description: 'The shape of this Pokémon for Pokédex search.',
  }),
  evolves_from_species: z
    .xor([PokemonSpeciesSummarySchema, z.null()])
    .meta({ description: 'The Pokémon species that evolves into this Pokemon_species.' }),
  evolution_chain: EvolutionChainSummarySchema.meta({
    description: 'The evolution chain this Pokémon species is a member of.',
  }),
  habitat: z
    .xor([PokemonHabitatSummarySchema, z.null()])
    .meta({ description: 'The habitat this Pokémon species can be encountered in.' }),
  generation: GenerationSummarySchema.meta({
    description: 'The generation this Pokémon species was introduced in.',
  }),
  names: z
    .array(PokemonSpeciesNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pal_park_encounters: z
    .array(PokemonSpeciesPalParkEncounterSchema)
    .meta({
      description: 'A list of encounters that can be had with this Pokémon species in pal park.',
      readOnly: true,
    }),
  form_descriptions: z
    .array(PokemonSpeciesDescriptionSchema)
    .meta({
      description: 'Descriptions of different forms Pokémon take on within the Pokémon species.',
      readOnly: true,
    }),
  flavor_text_entries: z
    .array(PokemonSpeciesFlavorTextSchema)
    .meta({
      description: 'A list of flavor text entries for this Pokémon species.',
      readOnly: true,
    }),
  genera: z
    .array(PokemonSpeciesGenusSchema)
    .meta({
      description: 'The genus of this Pokémon species listed in multiple languages.',
      readOnly: true,
    }),
  varieties: z
    .array(PokemonSpeciesVarietySchema)
    .meta({
      description: 'A list of the Pokémon that exist within this Pokémon species.',
      readOnly: true,
    }),
})

export type PokemonSpeciesDetail = z.infer<typeof PokemonSpeciesDetailSchema>

export const RegionNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type RegionName = z.infer<typeof RegionNameSchema>

export const RegionDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  locations: z
    .array(LocationSummarySchema)
    .meta({ description: 'A list of locations that can be found in this region.', readOnly: true }),
  main_generation: z
    .xor([GenerationSummarySchema, z.null()])
    .meta({ description: 'The generation this region was introduced in.', readOnly: true }),
  names: z
    .array(RegionNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
  pokedexes: z
    .array(PokedexSummarySchema)
    .meta({
      description: 'A list of pokédexes that catalogue Pokémon in this region.',
      readOnly: true,
    }),
  version_groups: z
    .array(VersionGroupSummarySchema)
    .meta({
      description: 'A list of version groups where this region can be visited.',
      readOnly: true,
    }),
})

export type RegionDetail = z.infer<typeof RegionDetailSchema>

export const StatAffectingMovesSchema = z.object({
  increase: z
    .array(MoveStatChangeSchema)
    .meta({ description: 'A list of moves and how they change the referenced stat.' }),
  decrease: z
    .array(MoveStatChangeSchema)
    .meta({ description: 'A list of moves and how they change the referenced stat.' }),
})

export type StatAffectingMoves = z.infer<typeof StatAffectingMovesSchema>

export const StatAffectingNaturesSchema = z.object({
  increase: z
    .array(NatureSummarySchema)
    .meta({ description: 'A list of natures and how they change the referenced stat.' }),
  decrease: z
    .array(NatureSummarySchema)
    .meta({ description: 'A list of nature sand how they change the referenced stat.' }),
})

export type StatAffectingNatures = z.infer<typeof StatAffectingNaturesSchema>

export const StatNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type StatName = z.infer<typeof StatNameSchema>

export const StatDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  game_index: z.int().min(0).max(32767).meta({ description: 'ID the games use for this stat.' }),
  is_battle_only: z
    .boolean()
    .meta({ description: 'Whether this stat only exists within a battle.' })
    .exactOptional(),
  affecting_moves: StatAffectingMovesSchema.meta({
    description: 'A detail of moves which affect this stat positively or negatively.',
    readOnly: true,
  }),
  affecting_natures: StatAffectingNaturesSchema.meta({
    description: 'A detail of natures which affect this stat positively or negatively.',
    readOnly: true,
  }),
  affecting_items: z
    .array(ItemSummarySchema)
    .meta({
      description: 'Items that affect this stat, such as vitamins and battle items.',
      readOnly: true,
    }),
  characteristics: z
    .array(CharacteristicSummarySchema)
    .meta({
      description:
        'A list of characteristics that are set on a Pokémon when its highest base stat is this stat.',
      readOnly: true,
    }),
  move_damage_class: z
    .xor([MoveDamageClassSummarySchema, z.null()])
    .meta({ description: 'The class of damage this stat is directly related to.' }),
  names: z
    .array(StatNameSchema)
    .meta({
      description: 'The name of this resource listed in different languages.',
      readOnly: true,
    }),
})

export type StatDetail = z.infer<typeof StatDetailSchema>

export const SuperContestEffectFlavorTextSchema = z.object({
  flavor_text: z
    .string()
    .max(500)
    .meta({ description: 'The localized flavor text for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type SuperContestEffectFlavorText = z.infer<typeof SuperContestEffectFlavorTextSchema>

export const SuperContestEffectDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  appeal: z
    .int()
    .min(0)
    .max(32767)
    .meta({ description: 'The level of appeal this super contest effect has.' }),
  flavor_text_entries: z
    .array(SuperContestEffectFlavorTextSchema)
    .meta({
      description: 'The flavor text of this super contest effect listed in different languages.',
      readOnly: true,
    }),
  moves: z
    .array(MoveSummarySchema)
    .meta({
      description: 'A list of moves that have the effect when used in super contests.',
      readOnly: true,
    }),
})

export type SuperContestEffectDetail = z.infer<typeof SuperContestEffectDetailSchema>

export const TypeRelationshipsSchema = z.object({
  no_damage_to: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types this type has no effect on.' }),
  half_damage_to: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types this type is not very effect against.' }),
  double_damage_to: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types this type is very effect against.' }),
  no_damage_from: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types that have no effect on this type.' }),
  half_damage_from: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types that are not very effective against this type.' }),
  double_damage_from: z
    .array(TypeSummarySchema)
    .meta({ description: 'A list of types that are very effective against this type.' }),
})

export type TypeRelationships = z.infer<typeof TypeRelationshipsSchema>

export const TypePastRelationshipsSchema = z.object({
  generation: GenerationSummarySchema.meta({
    description: 'The last generation in which the referenced type had the listed damage relations',
  }),
  damage_relations: TypeRelationshipsSchema.meta({
    description:
      'The damage relations the referenced type had up to and including the listed generation',
  }),
})

export type TypePastRelationships = z.infer<typeof TypePastRelationshipsSchema>

export const TypeGameIndexSchema = z.object({
  game_index: z
    .int()
    .min(0)
    .max(2147483647)
    .meta({ description: 'The internal id of an API resource within game data.' }),
  generation: GenerationSummarySchema.meta({
    description: 'The generation relevent to this game index.',
  }),
})

export type TypeGameIndex = z.infer<typeof TypeGameIndexSchema>

export const TypeNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type TypeName = z.infer<typeof TypeNameSchema>

export const TypePokemonSchema = z.object({
  slot: z.int().min(1).max(2).meta({ description: "The order the Pokémon's types are listed in." }),
  pokemon: PokemonSummarySchema.meta({ description: 'The Pokémon that has the referenced type.' }),
})

export type TypePokemon = z.infer<typeof TypePokemonSchema>

export const TypeGameSpriteSchema = z.object({
  name_icon: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL of the icon displaying the type name in this game, or null if unavailable.',
    })
    .exactOptional(),
  symbol_icon: z
    .string()
    .nullable()
    .meta({ description: 'The URL of the type symbol icon in this game, or null if unavailable.' })
    .exactOptional(),
})

export type TypeGameSprite = z.infer<typeof TypeGameSpriteSchema>

export const TypeDetailSchema = z
  .object({
    id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
    name: z.string().max(200).meta({ description: 'The name for this resource.' }),
    damage_relations: TypeRelationshipsSchema.meta({
      description: 'A detail of how effective this type is toward others and vice versa.',
      readOnly: true,
    }),
    past_damage_relations: z
      .array(TypePastRelationshipsSchema)
      .meta({
        description:
          'A list of details of how effective this type was toward others and vice versa in previous generations',
        readOnly: true,
      }),
    game_indices: z
      .array(TypeGameIndexSchema)
      .meta({
        description: 'A list of game indices relevent to this item by generation.',
        readOnly: true,
      }),
    generation: GenerationSummarySchema.meta({
      description: 'The generation this type was introduced in.',
    }),
    move_damage_class: z
      .xor([MoveDamageClassSummarySchema, z.null()])
      .meta({ description: 'The class of damage inflicted by this type.' }),
    names: z
      .array(TypeNameSchema)
      .meta({
        description: 'The name of this resource listed in different languages.',
        readOnly: true,
      }),
    pokemon: z
      .array(TypePokemonSchema)
      .meta({ description: 'A list of details of Pokémon that have this type.', readOnly: true }),
    moves: z
      .array(MoveSummarySchema)
      .meta({ description: 'A list of moves that have this type.', readOnly: true }),
    sprites: z
      .record(z.string(), z.record(z.string(), TypeGameSpriteSchema))
      .meta({
        description:
          'Type icons grouped by generation and game, with name_icon and symbol_icon URLs. Unavailable icons are null.',
        readOnly: true,
      }),
  })
  .meta({ description: 'Serializer for the Type resource' })

export type TypeDetail = z.infer<typeof TypeDetailSchema>

export const VersionNameSchema = z.object({
  name: z
    .string()
    .max(200)
    .meta({ description: 'The localized name for an API resource in a specific language.' }),
  language: LanguageSummarySchema.meta({ description: 'The language this name is in.' }),
})

export type VersionName = z.infer<typeof VersionNameSchema>

export const VersionDetailSchema = z
  .object({
    id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
    name: z.string().max(200).meta({ description: 'The name for this resource.' }),
    names: z
      .array(VersionNameSchema)
      .meta({
        description: 'The name of this resource listed in different languages.',
        readOnly: true,
      }),
    version_group: VersionGroupSummarySchema.meta({
      description: 'The version group this version belongs to.',
    }),
  })
  .meta({
    description:
      "Should have a link to Version Group info but the Circular\ndependency and compilation order fight eachother and I'm\nnot sure how to add anything other than a hyperlink",
  })

export type VersionDetail = z.infer<typeof VersionDetailSchema>

export const VersionGroupDetailSchema = z.object({
  id: z.int().meta({ description: 'The identifier for this resource.', readOnly: true }),
  name: z.string().max(200).meta({ description: 'The name for this resource.' }),
  order: z
    .int()
    .min(-1)
    .max(32767)
    .nullable()
    .meta({
      description:
        'Order for sorting. Almost by date of release, except similar versions are grouped together.',
    })
    .exactOptional(),
  generation: GenerationSummarySchema.meta({
    description: 'The generation this version was introduced in.',
  }),
  move_learn_methods: z
    .array(MoveLearnMethodSummarySchema)
    .meta({
      description: 'A list of methods in which Pokémon can learn moves in this version group.',
      readOnly: true,
    }),
  pokedexes: z
    .array(PokedexSummarySchema)
    .meta({ description: 'A list of Pokédexes introduces in this version group.', readOnly: true }),
  regions: z
    .array(RegionSummarySchema)
    .meta({
      description: 'A list of regions that can be visited in this version group.',
      readOnly: true,
    }),
  versions: z
    .array(VersionSummarySchema)
    .meta({ description: 'The versions this version group owns.', readOnly: true }),
})

export type VersionGroupDetail = z.infer<typeof VersionGroupDetailSchema>

export const getApiV2MetaIndexHandler = defineHandler({ response: PokeapiMetaResponseSchema })

export const getApiV2AbilityIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedAbilitySummaryListSchema,
})

export const getApiV2AbilityIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: AbilityDetailSchema,
})

export const getApiV2BerryIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedBerrySummaryListSchema,
})

export const getApiV2BerryIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BerryDetailSchema,
})

export const getApiV2BerryFirmnessIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedBerryFirmnessSummaryListSchema,
})

export const getApiV2BerryFirmnessIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BerryFirmnessDetailSchema,
})

export const getApiV2BerryFlavorIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedBerryFlavorSummaryListSchema,
})

export const getApiV2BerryFlavorIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: BerryFlavorDetailSchema,
})

export const getApiV2CharacteristicIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedCharacteristicSummaryListSchema,
})

export const getApiV2CharacteristicIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CharacteristicDetailSchema,
})

export const getApiV2ContestTypeIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedContestTypeSummaryListSchema,
})

export const getApiV2ContestTypeIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContestTypeDetailSchema,
})

export const getApiV2ContestEffectIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedContestEffectSummaryListSchema,
})

export const getApiV2ContestEffectIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ContestEffectDetailSchema,
})

export const getApiV2EggGroupIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEggGroupSummaryListSchema,
})

export const getApiV2EggGroupIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EggGroupDetailSchema,
})

export const getApiV2EncounterMethodIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEncounterMethodSummaryListSchema,
})

export const getApiV2EncounterMethodIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EncounterMethodDetailSchema,
})

export const getApiV2EncounterConditionIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEncounterConditionSummaryListSchema,
})

export const getApiV2EncounterConditionIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EncounterConditionDetailSchema,
})

export const getApiV2EncounterConditionValueIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEncounterConditionValueSummaryListSchema,
})

export const getApiV2EncounterConditionValueIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EncounterConditionValueDetailSchema,
})

export const getApiV2EvolutionChainIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedEvolutionChainSummaryListSchema,
})

export const getApiV2EvolutionChainIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EvolutionChainDetailSchema,
})

export const getApiV2EvolutionTriggerIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEvolutionTriggerSummaryListSchema,
})

export const getApiV2EvolutionTriggerIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EvolutionTriggerDetailSchema,
})

export const getApiV2EvolutionVariableIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedEvolutionVariableSummaryListSchema,
})

export const getApiV2EvolutionVariableIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: EvolutionVariableDetailSchema,
})

export const getApiV2GenerationIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedGenerationSummaryListSchema,
})

export const getApiV2GenerationIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GenerationDetailSchema,
})

export const getApiV2GenderIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedGenderSummaryListSchema,
})

export const getApiV2GenderIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GenderDetailSchema,
})

export const getApiV2GrowthRateIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedGrowthRateSummaryListSchema,
})

export const getApiV2GrowthRateIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: GrowthRateDetailSchema,
})

export const getApiV2ItemIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedItemSummaryListSchema,
})

export const getApiV2ItemIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemDetailSchema,
})

export const getApiV2ItemCategoryIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedItemCategorySummaryListSchema,
})

export const getApiV2ItemCategoryIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemCategoryDetailSchema,
})

export const getApiV2ItemAttributeIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedItemAttributeSummaryListSchema,
})

export const getApiV2ItemAttributeIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemAttributeDetailSchema,
})

export const getApiV2ItemFlingEffectIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedItemFlingEffectSummaryListSchema,
})

export const getApiV2ItemFlingEffectIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemFlingEffectDetailSchema,
})

export const getApiV2ItemPocketIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedItemPocketSummaryListSchema,
})

export const getApiV2ItemPocketIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: ItemPocketDetailSchema,
})

export const getApiV2CurrencyIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedCurrencySummaryListSchema,
})

export const getApiV2CurrencyIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: CurrencyDetailSchema,
})

export const getApiV2LanguageIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedLanguageSummaryListSchema,
})

export const getApiV2LanguageIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LanguageDetailSchema,
})

export const getApiV2LocationIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedLocationSummaryListSchema,
})

export const getApiV2LocationIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: LocationDetailSchema,
})

export const getApiV2LocationAreaIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedLocationAreaSummaryListSchema,
})

export const getApiV2LocationAreaIdIndexHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: LocationAreaDetailSchema,
})

export const getApiV2MachineIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedMachineSummaryListSchema,
})

export const getApiV2MachineIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MachineDetailSchema,
})

export const getApiV2MoveIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveSummaryListSchema,
})

export const getApiV2MoveIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveDetailSchema,
})

export const getApiV2MoveAilmentIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveMetaAilmentSummaryListSchema,
})

export const getApiV2MoveAilmentIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveMetaAilmentDetailSchema,
})

export const getApiV2MoveBattleStyleIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveBattleStyleSummaryListSchema,
})

export const getApiV2MoveBattleStyleIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveBattleStyleDetailSchema,
})

export const getApiV2MoveCategoryIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveMetaCategorySummaryListSchema,
})

export const getApiV2MoveCategoryIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveMetaCategoryDetailSchema,
})

export const getApiV2MoveDamageClassIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveDamageClassSummaryListSchema,
})

export const getApiV2MoveDamageClassIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveDamageClassDetailSchema,
})

export const getApiV2MoveLearnMethodIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveLearnMethodSummaryListSchema,
})

export const getApiV2MoveLearnMethodIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveLearnMethodDetailSchema,
})

export const getApiV2MoveTargetIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedMoveTargetSummaryListSchema,
})

export const getApiV2MoveTargetIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: MoveTargetDetailSchema,
})

export const getApiV2NatureIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedNatureSummaryListSchema,
})

export const getApiV2NatureIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: NatureDetailSchema,
})

export const getApiV2PalParkAreaIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPalParkAreaSummaryListSchema,
})

export const getApiV2PalParkAreaIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PalParkAreaDetailSchema,
})

export const getApiV2PokedexIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokedexSummaryListSchema,
})

export const getApiV2PokedexIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokedexDetailSchema,
})

export const getApiV2PokemonIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonSummaryListSchema,
})

export const getApiV2PokemonIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonDetailSchema,
})

export const getApiV2PokemonColorIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonColorSummaryListSchema,
})

export const getApiV2PokemonColorIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonColorDetailSchema,
})

export const getApiV2PokemonFormIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonFormSummaryListSchema,
})

export const getApiV2PokemonFormIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonFormDetailSchema,
})

export const getApiV2PokemonHabitatIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonHabitatSummaryListSchema,
})

export const getApiV2PokemonHabitatIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonHabitatDetailSchema,
})

export const getApiV2PokemonShapeIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonShapeSummaryListSchema,
})

export const getApiV2PokemonShapeIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonShapeDetailSchema,
})

export const getApiV2PokemonSpeciesIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokemonSpeciesSummaryListSchema,
})

export const getApiV2PokemonSpeciesIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokemonSpeciesDetailSchema,
})

export const getApiV2PokeathlonStatIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedPokeathlonStatSummaryListSchema,
})

export const getApiV2PokeathlonStatIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: PokeathlonStatDetailSchema,
})

export const getApiV2RegionIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedRegionSummaryListSchema,
})

export const getApiV2RegionIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RegionDetailSchema,
})

export const getApiV2StatIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedStatSummaryListSchema,
})

export const getApiV2StatIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: StatDetailSchema,
})

export const getApiV2SuperContestEffectIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: PaginatedSuperContestEffectSummaryListSchema,
})

export const getApiV2SuperContestEffectIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: SuperContestEffectDetailSchema,
})

export const getApiV2TypeIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedTypeSummaryListSchema,
})

export const getApiV2TypeIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: TypeDetailSchema,
})

export const getApiV2VersionIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedVersionSummaryListSchema,
})

export const getApiV2VersionIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VersionDetailSchema,
})

export const getApiV2VersionGroupIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    q: z.string().exactOptional(),
  }),
  response: PaginatedVersionGroupSummaryListSchema,
})

export const getApiV2VersionGroupIdIndexHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: VersionGroupDetailSchema,
})

export const getApiV2PokemonPokemonIdEncountersHandler = defineHandler({
  param: z.object({
    pokemon_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  response: z.array(PokemonEncounterResponseSchema),
})
