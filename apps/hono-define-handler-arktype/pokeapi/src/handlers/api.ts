import { Hono } from 'hono'
import {
  getApiV2MetaIndexHandler,
  getApiV2AbilityIndexHandler,
  getApiV2AbilityIdIndexHandler,
  getApiV2BerryIndexHandler,
  getApiV2BerryIdIndexHandler,
  getApiV2BerryFirmnessIndexHandler,
  getApiV2BerryFirmnessIdIndexHandler,
  getApiV2BerryFlavorIndexHandler,
  getApiV2BerryFlavorIdIndexHandler,
  getApiV2CharacteristicIndexHandler,
  getApiV2CharacteristicIdIndexHandler,
  getApiV2ContestTypeIndexHandler,
  getApiV2ContestTypeIdIndexHandler,
  getApiV2ContestEffectIndexHandler,
  getApiV2ContestEffectIdIndexHandler,
  getApiV2EggGroupIndexHandler,
  getApiV2EggGroupIdIndexHandler,
  getApiV2EncounterMethodIndexHandler,
  getApiV2EncounterMethodIdIndexHandler,
  getApiV2EncounterConditionIndexHandler,
  getApiV2EncounterConditionIdIndexHandler,
  getApiV2EncounterConditionValueIndexHandler,
  getApiV2EncounterConditionValueIdIndexHandler,
  getApiV2EvolutionChainIndexHandler,
  getApiV2EvolutionChainIdIndexHandler,
  getApiV2EvolutionTriggerIndexHandler,
  getApiV2EvolutionTriggerIdIndexHandler,
  getApiV2EvolutionVariableIndexHandler,
  getApiV2EvolutionVariableIdIndexHandler,
  getApiV2GenerationIndexHandler,
  getApiV2GenerationIdIndexHandler,
  getApiV2GenderIndexHandler,
  getApiV2GenderIdIndexHandler,
  getApiV2GrowthRateIndexHandler,
  getApiV2GrowthRateIdIndexHandler,
  getApiV2ItemIndexHandler,
  getApiV2ItemIdIndexHandler,
  getApiV2ItemCategoryIndexHandler,
  getApiV2ItemCategoryIdIndexHandler,
  getApiV2ItemAttributeIndexHandler,
  getApiV2ItemAttributeIdIndexHandler,
  getApiV2ItemFlingEffectIndexHandler,
  getApiV2ItemFlingEffectIdIndexHandler,
  getApiV2ItemPocketIndexHandler,
  getApiV2ItemPocketIdIndexHandler,
  getApiV2CurrencyIndexHandler,
  getApiV2CurrencyIdIndexHandler,
  getApiV2LanguageIndexHandler,
  getApiV2LanguageIdIndexHandler,
  getApiV2LocationIndexHandler,
  getApiV2LocationIdIndexHandler,
  getApiV2LocationAreaIndexHandler,
  getApiV2LocationAreaIdIndexHandler,
  getApiV2MachineIndexHandler,
  getApiV2MachineIdIndexHandler,
  getApiV2MoveIndexHandler,
  getApiV2MoveIdIndexHandler,
  getApiV2MoveAilmentIndexHandler,
  getApiV2MoveAilmentIdIndexHandler,
  getApiV2MoveBattleStyleIndexHandler,
  getApiV2MoveBattleStyleIdIndexHandler,
  getApiV2MoveCategoryIndexHandler,
  getApiV2MoveCategoryIdIndexHandler,
  getApiV2MoveDamageClassIndexHandler,
  getApiV2MoveDamageClassIdIndexHandler,
  getApiV2MoveLearnMethodIndexHandler,
  getApiV2MoveLearnMethodIdIndexHandler,
  getApiV2MoveTargetIndexHandler,
  getApiV2MoveTargetIdIndexHandler,
  getApiV2NatureIndexHandler,
  getApiV2NatureIdIndexHandler,
  getApiV2PalParkAreaIndexHandler,
  getApiV2PalParkAreaIdIndexHandler,
  getApiV2PokedexIndexHandler,
  getApiV2PokedexIdIndexHandler,
  getApiV2PokemonIndexHandler,
  getApiV2PokemonIdIndexHandler,
  getApiV2PokemonColorIndexHandler,
  getApiV2PokemonColorIdIndexHandler,
  getApiV2PokemonFormIndexHandler,
  getApiV2PokemonFormIdIndexHandler,
  getApiV2PokemonHabitatIndexHandler,
  getApiV2PokemonHabitatIdIndexHandler,
  getApiV2PokemonShapeIndexHandler,
  getApiV2PokemonShapeIdIndexHandler,
  getApiV2PokemonSpeciesIndexHandler,
  getApiV2PokemonSpeciesIdIndexHandler,
  getApiV2PokeathlonStatIndexHandler,
  getApiV2PokeathlonStatIdIndexHandler,
  getApiV2RegionIndexHandler,
  getApiV2RegionIdIndexHandler,
  getApiV2StatIndexHandler,
  getApiV2StatIdIndexHandler,
  getApiV2SuperContestEffectIndexHandler,
  getApiV2SuperContestEffectIdIndexHandler,
  getApiV2TypeIndexHandler,
  getApiV2TypeIdIndexHandler,
  getApiV2VersionIndexHandler,
  getApiV2VersionIdIndexHandler,
  getApiV2VersionGroupIndexHandler,
  getApiV2VersionGroupIdIndexHandler,
  getApiV2PokemonPokemonIdEncountersHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/v2/meta/',
    getApiV2MetaIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ability/',
    getApiV2AbilityIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/ability/:id/',
    getApiV2AbilityIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry/',
    getApiV2BerryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry/:id/',
    getApiV2BerryIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry-firmness/',
    getApiV2BerryFirmnessIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry-firmness/:id/',
    getApiV2BerryFirmnessIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry-flavor/',
    getApiV2BerryFlavorIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/berry-flavor/:id/',
    getApiV2BerryFlavorIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/characteristic/',
    getApiV2CharacteristicIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/characteristic/:id/',
    getApiV2CharacteristicIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contest-type/',
    getApiV2ContestTypeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contest-type/:id/',
    getApiV2ContestTypeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contest-effect/',
    getApiV2ContestEffectIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/contest-effect/:id/',
    getApiV2ContestEffectIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/egg-group/',
    getApiV2EggGroupIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/egg-group/:id/',
    getApiV2EggGroupIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-method/',
    getApiV2EncounterMethodIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-method/:id/',
    getApiV2EncounterMethodIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-condition/',
    getApiV2EncounterConditionIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-condition/:id/',
    getApiV2EncounterConditionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-condition-value/',
    getApiV2EncounterConditionValueIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/encounter-condition-value/:id/',
    getApiV2EncounterConditionValueIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-chain/',
    getApiV2EvolutionChainIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-chain/:id/',
    getApiV2EvolutionChainIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-trigger/',
    getApiV2EvolutionTriggerIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-trigger/:id/',
    getApiV2EvolutionTriggerIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-variable/',
    getApiV2EvolutionVariableIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/evolution-variable/:id/',
    getApiV2EvolutionVariableIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/generation/',
    getApiV2GenerationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/generation/:id/',
    getApiV2GenerationIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/gender/',
    getApiV2GenderIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/gender/:id/',
    getApiV2GenderIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/growth-rate/',
    getApiV2GrowthRateIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/growth-rate/:id/',
    getApiV2GrowthRateIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item/',
    getApiV2ItemIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item/:id/',
    getApiV2ItemIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-category/',
    getApiV2ItemCategoryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-category/:id/',
    getApiV2ItemCategoryIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-attribute/',
    getApiV2ItemAttributeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-attribute/:id/',
    getApiV2ItemAttributeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-fling-effect/',
    getApiV2ItemFlingEffectIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-fling-effect/:id/',
    getApiV2ItemFlingEffectIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-pocket/',
    getApiV2ItemPocketIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/item-pocket/:id/',
    getApiV2ItemPocketIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/currency/',
    getApiV2CurrencyIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/currency/:id/',
    getApiV2CurrencyIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/language/',
    getApiV2LanguageIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/language/:id/',
    getApiV2LanguageIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/location/',
    getApiV2LocationIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/location/:id/',
    getApiV2LocationIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/location-area/',
    getApiV2LocationAreaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/location-area/:id/',
    getApiV2LocationAreaIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/machine/',
    getApiV2MachineIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/machine/:id/',
    getApiV2MachineIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move/',
    getApiV2MoveIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move/:id/',
    getApiV2MoveIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-ailment/',
    getApiV2MoveAilmentIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-ailment/:id/',
    getApiV2MoveAilmentIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-battle-style/',
    getApiV2MoveBattleStyleIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-battle-style/:id/',
    getApiV2MoveBattleStyleIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-category/',
    getApiV2MoveCategoryIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-category/:id/',
    getApiV2MoveCategoryIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-damage-class/',
    getApiV2MoveDamageClassIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-damage-class/:id/',
    getApiV2MoveDamageClassIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-learn-method/',
    getApiV2MoveLearnMethodIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-learn-method/:id/',
    getApiV2MoveLearnMethodIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-target/',
    getApiV2MoveTargetIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/move-target/:id/',
    getApiV2MoveTargetIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/nature/',
    getApiV2NatureIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/nature/:id/',
    getApiV2NatureIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pal-park-area/',
    getApiV2PalParkAreaIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pal-park-area/:id/',
    getApiV2PalParkAreaIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokedex/',
    getApiV2PokedexIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokedex/:id/',
    getApiV2PokedexIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon/',
    getApiV2PokemonIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon/:id/',
    getApiV2PokemonIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-color/',
    getApiV2PokemonColorIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-color/:id/',
    getApiV2PokemonColorIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-form/',
    getApiV2PokemonFormIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-form/:id/',
    getApiV2PokemonFormIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-habitat/',
    getApiV2PokemonHabitatIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-habitat/:id/',
    getApiV2PokemonHabitatIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-shape/',
    getApiV2PokemonShapeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-shape/:id/',
    getApiV2PokemonShapeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-species/',
    getApiV2PokemonSpeciesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon-species/:id/',
    getApiV2PokemonSpeciesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokeathlon-stat/',
    getApiV2PokeathlonStatIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokeathlon-stat/:id/',
    getApiV2PokeathlonStatIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/region/',
    getApiV2RegionIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/region/:id/',
    getApiV2RegionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stat/',
    getApiV2StatIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/stat/:id/',
    getApiV2StatIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/super-contest-effect/',
    getApiV2SuperContestEffectIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/super-contest-effect/:id/',
    getApiV2SuperContestEffectIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/type/',
    getApiV2TypeIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/type/:id/',
    getApiV2TypeIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/version/',
    getApiV2VersionIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/version/:id/',
    getApiV2VersionIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/version-group/',
    getApiV2VersionGroupIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/version-group/:id/',
    getApiV2VersionGroupIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/v2/pokemon/:pokemon_id/encounters',
    getApiV2PokemonPokemonIdEncountersHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
