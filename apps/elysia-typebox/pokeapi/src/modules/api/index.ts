import { Elysia } from 'elysia'
import {
  AbilityChangeSchema,
  AbilityChangeEffectTextSchema,
  AbilityDetailSchema,
  AbilityEffectTextSchema,
  AbilityFlavorTextSchema,
  AbilityNameSchema,
  AbilityPokemonDetailSchema,
  AbilitySummarySchema,
  BerryDetailSchema,
  BerryFirmnessDetailSchema,
  BerryFirmnessNameSchema,
  BerryFirmnessSummarySchema,
  BerryFlavorBerryMapSchema,
  BerryFlavorDetailSchema,
  BerryFlavorMapSchema,
  BerryFlavorNameSchema,
  BerryFlavorSummarySchema,
  BerrySummarySchema,
  CharacteristicDescriptionSchema,
  CharacteristicDetailSchema,
  CharacteristicSummarySchema,
  ContestEffectDetailSchema,
  ContestEffectEffectTextSchema,
  ContestEffectFlavorTextSchema,
  ContestEffectSummarySchema,
  ContestTypeDetailSchema,
  ContestTypeNameSchema,
  ContestTypeSummarySchema,
  CurrencyDetailSchema,
  CurrencyNameSchema,
  CurrencySummarySchema,
  EggGroupDetailSchema,
  EggGroupNameSchema,
  EggGroupSummarySchema,
  EncounterConditionDetailSchema,
  EncounterConditionNameSchema,
  EncounterConditionSummarySchema,
  EncounterConditionValueDetailSchema,
  EncounterConditionValueNameSchema,
  EncounterConditionValueSummarySchema,
  EncounterMethodDetailSchema,
  EncounterMethodNameSchema,
  EncounterMethodSummarySchema,
  EncounterPokemonDetailSchema,
  EvolutionChainDetailSchema,
  EvolutionChainLinkSchema,
  EvolutionChainSummarySchema,
  EvolutionConditionExpressionSchema,
  EvolutionTriggerDetailSchema,
  EvolutionTriggerNameSchema,
  EvolutionTriggerSummarySchema,
  EvolutionVariableDescriptionSchema,
  EvolutionVariableDetailSchema,
  EvolutionVariableNameSchema,
  EvolutionVariableSummarySchema,
  ExperienceSchema,
  GenderDetailSchema,
  GenderPokemonSpeciesSchema,
  GenderSummarySchema,
  GenerationDetailSchema,
  GenerationNameSchema,
  GenerationSummarySchema,
  GrowthRateDescriptionSchema,
  GrowthRateDetailSchema,
  GrowthRateSummarySchema,
  ItemAttributeDescriptionSchema,
  ItemAttributeDetailSchema,
  ItemAttributeNameSchema,
  ItemAttributeSummarySchema,
  ItemCategoryDetailSchema,
  ItemCategoryNameSchema,
  ItemCategorySummarySchema,
  ItemDetailSchema,
  ItemEffectTextSchema,
  ItemFlavorTextSchema,
  ItemFlingEffectDetailSchema,
  ItemFlingEffectEffectTextSchema,
  ItemFlingEffectSummarySchema,
  ItemGameIndexSchema,
  ItemMachineSchema,
  ItemNameSchema,
  ItemPocketDetailSchema,
  ItemPocketNameSchema,
  ItemPocketSummarySchema,
  ItemPriceSchema,
  ItemSpritesSchema,
  ItemSummarySchema,
  LanguageDetailSchema,
  LanguageNameSchema,
  LanguageSummarySchema,
  LocationAreaDetailSchema,
  LocationAreaEncounterDetailSchema,
  LocationAreaEncounterRateSchema,
  LocationAreaEncounterVersionDetailSchema,
  LocationAreaNameSchema,
  LocationAreaPokemonEncounterSchema,
  LocationAreaPokemonEncounterVersionSchema,
  LocationAreaSummarySchema,
  LocationDetailSchema,
  LocationGameIndexSchema,
  LocationNameSchema,
  LocationSummarySchema,
  MachineDetailSchema,
  MachineSummarySchema,
  MoveBattleStyleDetailSchema,
  MoveBattleStyleNameSchema,
  MoveBattleStyleSummarySchema,
  MoveChangeSchema,
  MoveComboUsageSchema,
  MoveCombosSchema,
  MoveDamageClassDescriptionSchema,
  MoveDamageClassDetailSchema,
  MoveDamageClassNameSchema,
  MoveDamageClassSummarySchema,
  MoveDetailSchema,
  MoveEffectChangeSchema,
  MoveEffectChangeEffectTextSchema,
  MoveEffectEffectTextSchema,
  MoveFlavorTextSchema,
  MoveLearnMethodDescriptionSchema,
  MoveLearnMethodDetailSchema,
  MoveLearnMethodNameSchema,
  MoveLearnMethodSummarySchema,
  MoveMetaSchema,
  MoveMetaAilmentDetailSchema,
  MoveMetaAilmentNameSchema,
  MoveMetaAilmentSummarySchema,
  MoveMetaCategoryDescriptionSchema,
  MoveMetaCategoryDetailSchema,
  MoveMetaCategorySummarySchema,
  MoveMetaStatChangeSchema,
  MoveNameSchema,
  MoveStatChangeSchema,
  MoveSummarySchema,
  MoveTargetDescriptionSchema,
  MoveTargetDetailSchema,
  MoveTargetNameSchema,
  MoveTargetSummarySchema,
  NatureBattleStylePreferenceSchema,
  NatureDetailSchema,
  NatureNameSchema,
  NaturePokeathlonStatSchema,
  NatureSummarySchema,
  PaginatedAbilitySummaryListSchema,
  PaginatedBerryFirmnessSummaryListSchema,
  PaginatedBerryFlavorSummaryListSchema,
  PaginatedBerrySummaryListSchema,
  PaginatedCharacteristicSummaryListSchema,
  PaginatedContestEffectSummaryListSchema,
  PaginatedContestTypeSummaryListSchema,
  PaginatedCurrencySummaryListSchema,
  PaginatedEggGroupSummaryListSchema,
  PaginatedEncounterConditionSummaryListSchema,
  PaginatedEncounterConditionValueSummaryListSchema,
  PaginatedEncounterMethodSummaryListSchema,
  PaginatedEvolutionChainSummaryListSchema,
  PaginatedEvolutionTriggerSummaryListSchema,
  PaginatedEvolutionVariableSummaryListSchema,
  PaginatedGenderSummaryListSchema,
  PaginatedGenerationSummaryListSchema,
  PaginatedGrowthRateSummaryListSchema,
  PaginatedItemAttributeSummaryListSchema,
  PaginatedItemCategorySummaryListSchema,
  PaginatedItemFlingEffectSummaryListSchema,
  PaginatedItemPocketSummaryListSchema,
  PaginatedItemSummaryListSchema,
  PaginatedLanguageSummaryListSchema,
  PaginatedLocationAreaSummaryListSchema,
  PaginatedLocationSummaryListSchema,
  PaginatedMachineSummaryListSchema,
  PaginatedMoveBattleStyleSummaryListSchema,
  PaginatedMoveDamageClassSummaryListSchema,
  PaginatedMoveLearnMethodSummaryListSchema,
  PaginatedMoveMetaAilmentSummaryListSchema,
  PaginatedMoveMetaCategorySummaryListSchema,
  PaginatedMoveSummaryListSchema,
  PaginatedMoveTargetSummaryListSchema,
  PaginatedNatureSummaryListSchema,
  PaginatedPalParkAreaSummaryListSchema,
  PaginatedPokeathlonStatSummaryListSchema,
  PaginatedPokedexSummaryListSchema,
  PaginatedPokemonColorSummaryListSchema,
  PaginatedPokemonFormSummaryListSchema,
  PaginatedPokemonHabitatSummaryListSchema,
  PaginatedPokemonShapeSummaryListSchema,
  PaginatedPokemonSpeciesSummaryListSchema,
  PaginatedPokemonSummaryListSchema,
  PaginatedRegionSummaryListSchema,
  PaginatedStatSummaryListSchema,
  PaginatedSuperContestEffectSummaryListSchema,
  PaginatedTypeSummaryListSchema,
  PaginatedVersionGroupSummaryListSchema,
  PaginatedVersionSummaryListSchema,
  PalParkAreaDetailSchema,
  PalParkAreaNameSchema,
  PalParkAreaSummarySchema,
  PalParkEncounterSchema,
  PokeapiMetaResponseSchema,
  PokeathlonStatAffectingNatureSchema,
  PokeathlonStatAffectingNaturesSchema,
  PokeathlonStatDetailSchema,
  PokeathlonStatNameSchema,
  PokeathlonStatSummarySchema,
  PokedexDescriptionSchema,
  PokedexDetailSchema,
  PokedexNameSchema,
  PokedexSummarySchema,
  PokemonAbilitySchema,
  PokemonAbilityPastSchema,
  PokemonColorDetailSchema,
  PokemonColorNameSchema,
  PokemonColorSummarySchema,
  PokemonCriesSchema,
  PokemonDetailSchema,
  PokemonDexEntrySchema,
  PokemonDexNumberSchema,
  PokemonEncounterDetailResponseSchema,
  PokemonEncounterResponseSchema,
  PokemonEncounterVersionDetailResponseSchema,
  PokemonEvolutionSchema,
  PokemonFormDetailSchema,
  PokemonFormFlavorTextSchema,
  PokemonFormNameSchema,
  PokemonFormSpritesSchema,
  PokemonFormSummarySchema,
  PokemonFormTriggerConditionSchema,
  PokemonFormTypeSchema,
  PokemonGameIndexSchema,
  PokemonHabitatDetailSchema,
  PokemonHabitatNameSchema,
  PokemonHabitatSummarySchema,
  PokemonHeldItemSchema,
  PokemonHeldItemSummarySchema,
  PokemonHeldItemVersionSchema,
  PokemonMoveSchema,
  PokemonMoveVersionGroupSchema,
  PokemonPastAbilitySchema,
  PokemonPastStatSchema,
  PokemonPastTypeSchema,
  PokemonShapeAwesomeNameSchema,
  PokemonShapeDetailSchema,
  PokemonShapeNameSchema,
  PokemonShapeSummarySchema,
  PokemonSpeciesDescriptionSchema,
  PokemonSpeciesDetailSchema,
  PokemonSpeciesFlavorTextSchema,
  PokemonSpeciesGenusSchema,
  PokemonSpeciesNameSchema,
  PokemonSpeciesPalParkEncounterSchema,
  PokemonSpeciesSummarySchema,
  PokemonSpeciesVarietySchema,
  PokemonSpritesSchema,
  PokemonSpritesOtherSchema,
  PokemonSpritesOtherDreamWorldSchema,
  PokemonSpritesOtherHomeSchema,
  PokemonSpritesOtherOfficialArtworkSchema,
  PokemonSpritesOtherShowdownSchema,
  PokemonStatSchema,
  PokemonSummarySchema,
  PokemonTypeSchema,
  RegionDetailSchema,
  RegionNameSchema,
  RegionSummarySchema,
  StatAffectingMovesSchema,
  StatAffectingNaturesSchema,
  StatDetailSchema,
  StatNameSchema,
  StatSummarySchema,
  SuperContestEffectDetailSchema,
  SuperContestEffectFlavorTextSchema,
  SuperContestEffectSummarySchema,
  TypeDetailSchema,
  TypeGameIndexSchema,
  TypeGameSpriteSchema,
  TypeNameSchema,
  TypePastRelationshipsSchema,
  TypePokemonSchema,
  TypeRelationshipsSchema,
  TypeSummarySchema,
  VersionDetailSchema,
  VersionGroupDetailSchema,
  VersionGroupSummarySchema,
  VersionNameSchema,
  VersionSummarySchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    AbilityChange: AbilityChangeSchema,
    AbilityChangeEffectText: AbilityChangeEffectTextSchema,
    AbilityDetail: AbilityDetailSchema,
    AbilityEffectText: AbilityEffectTextSchema,
    AbilityFlavorText: AbilityFlavorTextSchema,
    AbilityName: AbilityNameSchema,
    AbilityPokemonDetail: AbilityPokemonDetailSchema,
    AbilitySummary: AbilitySummarySchema,
    BerryDetail: BerryDetailSchema,
    BerryFirmnessDetail: BerryFirmnessDetailSchema,
    BerryFirmnessName: BerryFirmnessNameSchema,
    BerryFirmnessSummary: BerryFirmnessSummarySchema,
    BerryFlavorBerryMap: BerryFlavorBerryMapSchema,
    BerryFlavorDetail: BerryFlavorDetailSchema,
    BerryFlavorMap: BerryFlavorMapSchema,
    BerryFlavorName: BerryFlavorNameSchema,
    BerryFlavorSummary: BerryFlavorSummarySchema,
    BerrySummary: BerrySummarySchema,
    CharacteristicDescription: CharacteristicDescriptionSchema,
    CharacteristicDetail: CharacteristicDetailSchema,
    CharacteristicSummary: CharacteristicSummarySchema,
    ContestEffectDetail: ContestEffectDetailSchema,
    ContestEffectEffectText: ContestEffectEffectTextSchema,
    ContestEffectFlavorText: ContestEffectFlavorTextSchema,
    ContestEffectSummary: ContestEffectSummarySchema,
    ContestTypeDetail: ContestTypeDetailSchema,
    ContestTypeName: ContestTypeNameSchema,
    ContestTypeSummary: ContestTypeSummarySchema,
    CurrencyDetail: CurrencyDetailSchema,
    CurrencyName: CurrencyNameSchema,
    CurrencySummary: CurrencySummarySchema,
    EggGroupDetail: EggGroupDetailSchema,
    EggGroupName: EggGroupNameSchema,
    EggGroupSummary: EggGroupSummarySchema,
    EncounterConditionDetail: EncounterConditionDetailSchema,
    EncounterConditionName: EncounterConditionNameSchema,
    EncounterConditionSummary: EncounterConditionSummarySchema,
    EncounterConditionValueDetail: EncounterConditionValueDetailSchema,
    EncounterConditionValueName: EncounterConditionValueNameSchema,
    EncounterConditionValueSummary: EncounterConditionValueSummarySchema,
    EncounterMethodDetail: EncounterMethodDetailSchema,
    EncounterMethodName: EncounterMethodNameSchema,
    EncounterMethodSummary: EncounterMethodSummarySchema,
    EncounterPokemonDetail: EncounterPokemonDetailSchema,
    EvolutionChainDetail: EvolutionChainDetailSchema,
    EvolutionChainLink: EvolutionChainLinkSchema,
    EvolutionChainSummary: EvolutionChainSummarySchema,
    EvolutionConditionExpression: EvolutionConditionExpressionSchema,
    EvolutionTriggerDetail: EvolutionTriggerDetailSchema,
    EvolutionTriggerName: EvolutionTriggerNameSchema,
    EvolutionTriggerSummary: EvolutionTriggerSummarySchema,
    EvolutionVariableDescription: EvolutionVariableDescriptionSchema,
    EvolutionVariableDetail: EvolutionVariableDetailSchema,
    EvolutionVariableName: EvolutionVariableNameSchema,
    EvolutionVariableSummary: EvolutionVariableSummarySchema,
    Experience: ExperienceSchema,
    GenderDetail: GenderDetailSchema,
    GenderPokemonSpecies: GenderPokemonSpeciesSchema,
    GenderSummary: GenderSummarySchema,
    GenerationDetail: GenerationDetailSchema,
    GenerationName: GenerationNameSchema,
    GenerationSummary: GenerationSummarySchema,
    GrowthRateDescription: GrowthRateDescriptionSchema,
    GrowthRateDetail: GrowthRateDetailSchema,
    GrowthRateSummary: GrowthRateSummarySchema,
    ItemAttributeDescription: ItemAttributeDescriptionSchema,
    ItemAttributeDetail: ItemAttributeDetailSchema,
    ItemAttributeName: ItemAttributeNameSchema,
    ItemAttributeSummary: ItemAttributeSummarySchema,
    ItemCategoryDetail: ItemCategoryDetailSchema,
    ItemCategoryName: ItemCategoryNameSchema,
    ItemCategorySummary: ItemCategorySummarySchema,
    ItemDetail: ItemDetailSchema,
    ItemEffectText: ItemEffectTextSchema,
    ItemFlavorText: ItemFlavorTextSchema,
    ItemFlingEffectDetail: ItemFlingEffectDetailSchema,
    ItemFlingEffectEffectText: ItemFlingEffectEffectTextSchema,
    ItemFlingEffectSummary: ItemFlingEffectSummarySchema,
    ItemGameIndex: ItemGameIndexSchema,
    ItemMachine: ItemMachineSchema,
    ItemName: ItemNameSchema,
    ItemPocketDetail: ItemPocketDetailSchema,
    ItemPocketName: ItemPocketNameSchema,
    ItemPocketSummary: ItemPocketSummarySchema,
    ItemPrice: ItemPriceSchema,
    ItemSprites: ItemSpritesSchema,
    ItemSummary: ItemSummarySchema,
    LanguageDetail: LanguageDetailSchema,
    LanguageName: LanguageNameSchema,
    LanguageSummary: LanguageSummarySchema,
    LocationAreaDetail: LocationAreaDetailSchema,
    LocationAreaEncounterDetail: LocationAreaEncounterDetailSchema,
    LocationAreaEncounterRate: LocationAreaEncounterRateSchema,
    LocationAreaEncounterVersionDetail: LocationAreaEncounterVersionDetailSchema,
    LocationAreaName: LocationAreaNameSchema,
    LocationAreaPokemonEncounter: LocationAreaPokemonEncounterSchema,
    LocationAreaPokemonEncounterVersion: LocationAreaPokemonEncounterVersionSchema,
    LocationAreaSummary: LocationAreaSummarySchema,
    LocationDetail: LocationDetailSchema,
    LocationGameIndex: LocationGameIndexSchema,
    LocationName: LocationNameSchema,
    LocationSummary: LocationSummarySchema,
    MachineDetail: MachineDetailSchema,
    MachineSummary: MachineSummarySchema,
    MoveBattleStyleDetail: MoveBattleStyleDetailSchema,
    MoveBattleStyleName: MoveBattleStyleNameSchema,
    MoveBattleStyleSummary: MoveBattleStyleSummarySchema,
    MoveChange: MoveChangeSchema,
    MoveComboUsage: MoveComboUsageSchema,
    MoveCombos: MoveCombosSchema,
    MoveDamageClassDescription: MoveDamageClassDescriptionSchema,
    MoveDamageClassDetail: MoveDamageClassDetailSchema,
    MoveDamageClassName: MoveDamageClassNameSchema,
    MoveDamageClassSummary: MoveDamageClassSummarySchema,
    MoveDetail: MoveDetailSchema,
    MoveEffectChange: MoveEffectChangeSchema,
    MoveEffectChangeEffectText: MoveEffectChangeEffectTextSchema,
    MoveEffectEffectText: MoveEffectEffectTextSchema,
    MoveFlavorText: MoveFlavorTextSchema,
    MoveLearnMethodDescription: MoveLearnMethodDescriptionSchema,
    MoveLearnMethodDetail: MoveLearnMethodDetailSchema,
    MoveLearnMethodName: MoveLearnMethodNameSchema,
    MoveLearnMethodSummary: MoveLearnMethodSummarySchema,
    MoveMeta: MoveMetaSchema,
    MoveMetaAilmentDetail: MoveMetaAilmentDetailSchema,
    MoveMetaAilmentName: MoveMetaAilmentNameSchema,
    MoveMetaAilmentSummary: MoveMetaAilmentSummarySchema,
    MoveMetaCategoryDescription: MoveMetaCategoryDescriptionSchema,
    MoveMetaCategoryDetail: MoveMetaCategoryDetailSchema,
    MoveMetaCategorySummary: MoveMetaCategorySummarySchema,
    MoveMetaStatChange: MoveMetaStatChangeSchema,
    MoveName: MoveNameSchema,
    MoveStatChange: MoveStatChangeSchema,
    MoveSummary: MoveSummarySchema,
    MoveTargetDescription: MoveTargetDescriptionSchema,
    MoveTargetDetail: MoveTargetDetailSchema,
    MoveTargetName: MoveTargetNameSchema,
    MoveTargetSummary: MoveTargetSummarySchema,
    NatureBattleStylePreference: NatureBattleStylePreferenceSchema,
    NatureDetail: NatureDetailSchema,
    NatureName: NatureNameSchema,
    NaturePokeathlonStat: NaturePokeathlonStatSchema,
    NatureSummary: NatureSummarySchema,
    PaginatedAbilitySummaryList: PaginatedAbilitySummaryListSchema,
    PaginatedBerryFirmnessSummaryList: PaginatedBerryFirmnessSummaryListSchema,
    PaginatedBerryFlavorSummaryList: PaginatedBerryFlavorSummaryListSchema,
    PaginatedBerrySummaryList: PaginatedBerrySummaryListSchema,
    PaginatedCharacteristicSummaryList: PaginatedCharacteristicSummaryListSchema,
    PaginatedContestEffectSummaryList: PaginatedContestEffectSummaryListSchema,
    PaginatedContestTypeSummaryList: PaginatedContestTypeSummaryListSchema,
    PaginatedCurrencySummaryList: PaginatedCurrencySummaryListSchema,
    PaginatedEggGroupSummaryList: PaginatedEggGroupSummaryListSchema,
    PaginatedEncounterConditionSummaryList: PaginatedEncounterConditionSummaryListSchema,
    PaginatedEncounterConditionValueSummaryList: PaginatedEncounterConditionValueSummaryListSchema,
    PaginatedEncounterMethodSummaryList: PaginatedEncounterMethodSummaryListSchema,
    PaginatedEvolutionChainSummaryList: PaginatedEvolutionChainSummaryListSchema,
    PaginatedEvolutionTriggerSummaryList: PaginatedEvolutionTriggerSummaryListSchema,
    PaginatedEvolutionVariableSummaryList: PaginatedEvolutionVariableSummaryListSchema,
    PaginatedGenderSummaryList: PaginatedGenderSummaryListSchema,
    PaginatedGenerationSummaryList: PaginatedGenerationSummaryListSchema,
    PaginatedGrowthRateSummaryList: PaginatedGrowthRateSummaryListSchema,
    PaginatedItemAttributeSummaryList: PaginatedItemAttributeSummaryListSchema,
    PaginatedItemCategorySummaryList: PaginatedItemCategorySummaryListSchema,
    PaginatedItemFlingEffectSummaryList: PaginatedItemFlingEffectSummaryListSchema,
    PaginatedItemPocketSummaryList: PaginatedItemPocketSummaryListSchema,
    PaginatedItemSummaryList: PaginatedItemSummaryListSchema,
    PaginatedLanguageSummaryList: PaginatedLanguageSummaryListSchema,
    PaginatedLocationAreaSummaryList: PaginatedLocationAreaSummaryListSchema,
    PaginatedLocationSummaryList: PaginatedLocationSummaryListSchema,
    PaginatedMachineSummaryList: PaginatedMachineSummaryListSchema,
    PaginatedMoveBattleStyleSummaryList: PaginatedMoveBattleStyleSummaryListSchema,
    PaginatedMoveDamageClassSummaryList: PaginatedMoveDamageClassSummaryListSchema,
    PaginatedMoveLearnMethodSummaryList: PaginatedMoveLearnMethodSummaryListSchema,
    PaginatedMoveMetaAilmentSummaryList: PaginatedMoveMetaAilmentSummaryListSchema,
    PaginatedMoveMetaCategorySummaryList: PaginatedMoveMetaCategorySummaryListSchema,
    PaginatedMoveSummaryList: PaginatedMoveSummaryListSchema,
    PaginatedMoveTargetSummaryList: PaginatedMoveTargetSummaryListSchema,
    PaginatedNatureSummaryList: PaginatedNatureSummaryListSchema,
    PaginatedPalParkAreaSummaryList: PaginatedPalParkAreaSummaryListSchema,
    PaginatedPokeathlonStatSummaryList: PaginatedPokeathlonStatSummaryListSchema,
    PaginatedPokedexSummaryList: PaginatedPokedexSummaryListSchema,
    PaginatedPokemonColorSummaryList: PaginatedPokemonColorSummaryListSchema,
    PaginatedPokemonFormSummaryList: PaginatedPokemonFormSummaryListSchema,
    PaginatedPokemonHabitatSummaryList: PaginatedPokemonHabitatSummaryListSchema,
    PaginatedPokemonShapeSummaryList: PaginatedPokemonShapeSummaryListSchema,
    PaginatedPokemonSpeciesSummaryList: PaginatedPokemonSpeciesSummaryListSchema,
    PaginatedPokemonSummaryList: PaginatedPokemonSummaryListSchema,
    PaginatedRegionSummaryList: PaginatedRegionSummaryListSchema,
    PaginatedStatSummaryList: PaginatedStatSummaryListSchema,
    PaginatedSuperContestEffectSummaryList: PaginatedSuperContestEffectSummaryListSchema,
    PaginatedTypeSummaryList: PaginatedTypeSummaryListSchema,
    PaginatedVersionGroupSummaryList: PaginatedVersionGroupSummaryListSchema,
    PaginatedVersionSummaryList: PaginatedVersionSummaryListSchema,
    PalParkAreaDetail: PalParkAreaDetailSchema,
    PalParkAreaName: PalParkAreaNameSchema,
    PalParkAreaSummary: PalParkAreaSummarySchema,
    PalParkEncounter: PalParkEncounterSchema,
    PokeapiMetaResponse: PokeapiMetaResponseSchema,
    PokeathlonStatAffectingNature: PokeathlonStatAffectingNatureSchema,
    PokeathlonStatAffectingNatures: PokeathlonStatAffectingNaturesSchema,
    PokeathlonStatDetail: PokeathlonStatDetailSchema,
    PokeathlonStatName: PokeathlonStatNameSchema,
    PokeathlonStatSummary: PokeathlonStatSummarySchema,
    PokedexDescription: PokedexDescriptionSchema,
    PokedexDetail: PokedexDetailSchema,
    PokedexName: PokedexNameSchema,
    PokedexSummary: PokedexSummarySchema,
    PokemonAbility: PokemonAbilitySchema,
    PokemonAbilityPast: PokemonAbilityPastSchema,
    PokemonColorDetail: PokemonColorDetailSchema,
    PokemonColorName: PokemonColorNameSchema,
    PokemonColorSummary: PokemonColorSummarySchema,
    PokemonCries: PokemonCriesSchema,
    PokemonDetail: PokemonDetailSchema,
    PokemonDexEntry: PokemonDexEntrySchema,
    PokemonDexNumber: PokemonDexNumberSchema,
    PokemonEncounterDetailResponse: PokemonEncounterDetailResponseSchema,
    PokemonEncounterResponse: PokemonEncounterResponseSchema,
    PokemonEncounterVersionDetailResponse: PokemonEncounterVersionDetailResponseSchema,
    PokemonEvolution: PokemonEvolutionSchema,
    PokemonFormDetail: PokemonFormDetailSchema,
    PokemonFormFlavorText: PokemonFormFlavorTextSchema,
    PokemonFormName: PokemonFormNameSchema,
    PokemonFormSprites: PokemonFormSpritesSchema,
    PokemonFormSummary: PokemonFormSummarySchema,
    PokemonFormTriggerCondition: PokemonFormTriggerConditionSchema,
    PokemonFormType: PokemonFormTypeSchema,
    PokemonGameIndex: PokemonGameIndexSchema,
    PokemonHabitatDetail: PokemonHabitatDetailSchema,
    PokemonHabitatName: PokemonHabitatNameSchema,
    PokemonHabitatSummary: PokemonHabitatSummarySchema,
    PokemonHeldItem: PokemonHeldItemSchema,
    PokemonHeldItemSummary: PokemonHeldItemSummarySchema,
    PokemonHeldItemVersion: PokemonHeldItemVersionSchema,
    PokemonMove: PokemonMoveSchema,
    PokemonMoveVersionGroup: PokemonMoveVersionGroupSchema,
    PokemonPastAbility: PokemonPastAbilitySchema,
    PokemonPastStat: PokemonPastStatSchema,
    PokemonPastType: PokemonPastTypeSchema,
    PokemonShapeAwesomeName: PokemonShapeAwesomeNameSchema,
    PokemonShapeDetail: PokemonShapeDetailSchema,
    PokemonShapeName: PokemonShapeNameSchema,
    PokemonShapeSummary: PokemonShapeSummarySchema,
    PokemonSpeciesDescription: PokemonSpeciesDescriptionSchema,
    PokemonSpeciesDetail: PokemonSpeciesDetailSchema,
    PokemonSpeciesFlavorText: PokemonSpeciesFlavorTextSchema,
    PokemonSpeciesGenus: PokemonSpeciesGenusSchema,
    PokemonSpeciesName: PokemonSpeciesNameSchema,
    PokemonSpeciesPalParkEncounter: PokemonSpeciesPalParkEncounterSchema,
    PokemonSpeciesSummary: PokemonSpeciesSummarySchema,
    PokemonSpeciesVariety: PokemonSpeciesVarietySchema,
    PokemonSprites: PokemonSpritesSchema,
    PokemonSpritesOther: PokemonSpritesOtherSchema,
    PokemonSpritesOtherDreamWorld: PokemonSpritesOtherDreamWorldSchema,
    PokemonSpritesOtherHome: PokemonSpritesOtherHomeSchema,
    PokemonSpritesOtherOfficialArtwork: PokemonSpritesOtherOfficialArtworkSchema,
    PokemonSpritesOtherShowdown: PokemonSpritesOtherShowdownSchema,
    PokemonStat: PokemonStatSchema,
    PokemonSummary: PokemonSummarySchema,
    PokemonType: PokemonTypeSchema,
    RegionDetail: RegionDetailSchema,
    RegionName: RegionNameSchema,
    RegionSummary: RegionSummarySchema,
    StatAffectingMoves: StatAffectingMovesSchema,
    StatAffectingNatures: StatAffectingNaturesSchema,
    StatDetail: StatDetailSchema,
    StatName: StatNameSchema,
    StatSummary: StatSummarySchema,
    SuperContestEffectDetail: SuperContestEffectDetailSchema,
    SuperContestEffectFlavorText: SuperContestEffectFlavorTextSchema,
    SuperContestEffectSummary: SuperContestEffectSummarySchema,
    TypeDetail: TypeDetailSchema,
    TypeGameIndex: TypeGameIndexSchema,
    TypeGameSprite: TypeGameSpriteSchema,
    TypeName: TypeNameSchema,
    TypePastRelationships: TypePastRelationshipsSchema,
    TypePokemon: TypePokemonSchema,
    TypeRelationships: TypeRelationshipsSchema,
    TypeSummary: TypeSummarySchema,
    VersionDetail: VersionDetailSchema,
    VersionGroupDetail: VersionGroupDetailSchema,
    VersionGroupSummary: VersionGroupSummarySchema,
    VersionName: VersionNameSchema,
    VersionSummary: VersionSummarySchema,
  })
  .get('/api/v2/meta', () => { throw new Error('Not implemented') }, {
    response: { 200: 'PokeapiMetaResponse' },
    detail: {
      tags: ['utility'],
      summary: 'Get API metadata',
      description:
        'Returns metadata about the current deployed version of the API, including the git commit hash, deploy date, and tag (if any).',
      operationId: 'meta_retrieve',
    },
  })
  .get('/api/v2/ability', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.ability_listQuery,
    response: { 200: 'PaginatedAbilitySummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List abilities',
      description:
        'Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.',
      operationId: 'ability_list',
    },
  })
  .get('/api/v2/ability/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.ability_retrieveParams,
    response: { 200: 'AbilityDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get ability',
      description:
        'Abilities provide passive effects for Pokémon in battle or in the overworld. Pokémon have multiple possible abilities but can have only one ability at a time. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Ability) for greater detail.',
      operationId: 'ability_retrieve',
    },
  })
  .get('/api/v2/berry', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.berry_listQuery,
    response: { 200: 'PaginatedBerrySummaryList' },
    detail: {
      tags: ['berries'],
      summary: 'List berries',
      description:
        'Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.',
      operationId: 'berry_list',
    },
  })
  .get('/api/v2/berry/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.berry_retrieveParams,
    response: { 200: 'BerryDetail' },
    detail: {
      tags: ['berries'],
      summary: 'Get a berry',
      description:
        'Berries are small fruits that can provide HP and status condition restoration, stat enhancement, and even damage negation when eaten by Pokémon. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Berry) for greater detail.',
      operationId: 'berry_retrieve',
    },
  })
  .get('/api/v2/berry-firmness', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.berry_firmness_listQuery,
    response: { 200: 'PaginatedBerryFirmnessSummaryList' },
    detail: {
      tags: ['berries'],
      summary: 'List berry firmness',
      description:
        'Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.',
      operationId: 'berry_firmness_list',
    },
  })
  .get('/api/v2/berry-firmness/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.berry_firmness_retrieveParams,
    response: { 200: 'BerryFirmnessDetail' },
    detail: {
      tags: ['berries'],
      summary: 'Get berry by firmness',
      description:
        'Berries can be soft or hard. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Category:Berries_by_firmness) for greater detail.',
      operationId: 'berry_firmness_retrieve',
    },
  })
  .get('/api/v2/berry-flavor', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.berry_flavor_listQuery,
    response: { 200: 'PaginatedBerryFlavorSummaryList' },
    detail: {
      tags: ['berries'],
      summary: 'List berry flavors',
      description:
        'Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.',
      operationId: 'berry_flavor_list',
    },
  })
  .get('/api/v2/berry-flavor/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.berry_flavor_retrieveParams,
    response: { 200: 'BerryFlavorDetail' },
    detail: {
      tags: ['berries'],
      summary: 'Get berries by flavor',
      description:
        'Flavors determine whether a Pokémon will benefit or suffer from eating a berry based on their **nature**. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Flavor) for greater detail.',
      operationId: 'berry_flavor_retrieve',
    },
  })
  .get('/api/v2/characteristic', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.characteristic_listQuery,
    response: { 200: 'PaginatedCharacteristicSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List characteristics',
      description:
        "Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.",
      operationId: 'characteristic_list',
    },
  })
  .get('/api/v2/characteristic/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.characteristic_retrieveParams,
    response: { 200: 'CharacteristicDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get characteristic',
      description:
        "Characteristics indicate which stat contains a Pokémon's highest IV. A Pokémon's Characteristic is determined by the remainder of its highest IV divided by 5 (gene_modulo). Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Characteristic) for greater detail.",
      operationId: 'characteristic_retrieve',
    },
  })
  .get('/api/v2/contest-type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.contest_type_listQuery,
    response: { 200: 'PaginatedContestTypeSummaryList' },
    detail: {
      tags: ['contests'],
      summary: 'List contest types',
      description:
        "Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.",
      operationId: 'contest_type_list',
    },
  })
  .get('/api/v2/contest-type/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contest_type_retrieveParams,
    response: { 200: 'ContestTypeDetail' },
    detail: {
      tags: ['contests'],
      summary: 'Get contest type',
      description:
        "Contest types are categories judges used to weigh a Pokémon's condition in Pokémon contests. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Contest_condition) for greater detail.",
      operationId: 'contest_type_retrieve',
    },
  })
  .get('/api/v2/contest-effect', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.contest_effect_listQuery,
    response: { 200: 'PaginatedContestEffectSummaryList' },
    detail: {
      tags: ['contests'],
      summary: 'List contest effects',
      description: 'Contest effects refer to the effects of moves when used in contests.',
      operationId: 'contest_effect_list',
    },
  })
  .get('/api/v2/contest-effect/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.contest_effect_retrieveParams,
    response: { 200: 'ContestEffectDetail' },
    detail: {
      tags: ['contests'],
      summary: 'Get contest effect',
      description: 'Contest effects refer to the effects of moves when used in contests.',
      operationId: 'contest_effect_retrieve',
    },
  })
  .get('/api/v2/egg-group', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.egg_group_listQuery,
    response: { 200: 'PaginatedEggGroupSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List egg groups',
      description:
        'Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.',
      operationId: 'egg_group_list',
    },
  })
  .get('/api/v2/egg-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.egg_group_retrieveParams,
    response: { 200: 'EggGroupDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get egg group',
      description:
        'Egg Groups are categories which determine which Pokémon are able to interbreed. Pokémon may belong to either one or two Egg Groups. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Egg_Group) for greater detail.',
      operationId: 'egg_group_retrieve',
    },
  })
  .get('/api/v2/encounter-method', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.encounter_method_listQuery,
    response: { 200: 'PaginatedEncounterMethodSummaryList' },
    detail: {
      tags: ['encounters'],
      summary: 'List encounter methods',
      description:
        'Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.',
      operationId: 'encounter_method_list',
    },
  })
  .get('/api/v2/encounter-method/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.encounter_method_retrieveParams,
    response: { 200: 'EncounterMethodDetail' },
    detail: {
      tags: ['encounters'],
      summary: 'Get encounter method',
      description:
        'Methods by which the player might can encounter Pokémon in the wild, e.g., walking in tall grass. Check out Bulbapedia for greater detail.',
      operationId: 'encounter_method_retrieve',
    },
  })
  .get('/api/v2/encounter-condition', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.encounter_condition_listQuery,
    response: { 200: 'PaginatedEncounterConditionSummaryList' },
    detail: {
      tags: ['encounters'],
      summary: 'List encounter conditions',
      description:
        'Conditions which affect what pokemon might appear in the wild, e.g., day or night.',
      operationId: 'encounter_condition_list',
    },
  })
  .get('/api/v2/encounter-condition/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.encounter_condition_retrieveParams,
    response: { 200: 'EncounterConditionDetail' },
    detail: {
      tags: ['encounters'],
      summary: 'Get encounter condition',
      description:
        'Conditions which affect what pokemon might appear in the wild, e.g., day or night.',
      operationId: 'encounter_condition_retrieve',
    },
  })
  .get('/api/v2/encounter-condition-value', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.encounter_condition_value_listQuery,
    response: { 200: 'PaginatedEncounterConditionValueSummaryList' },
    detail: {
      tags: ['encounters'],
      summary: 'List encounter condition values',
      description:
        'Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.',
      operationId: 'encounter_condition_value_list',
    },
  })
  .get('/api/v2/encounter-condition-value/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.encounter_condition_value_retrieveParams,
    response: { 200: 'EncounterConditionValueDetail' },
    detail: {
      tags: ['encounters'],
      summary: 'Get encounter condition value',
      description:
        'Encounter condition values are the various states that an encounter condition can have, i.e., time of day can be either day or night.',
      operationId: 'encounter_condition_value_retrieve',
    },
  })
  .get('/api/v2/evolution-chain', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.evolution_chain_listQuery,
    response: { 200: 'PaginatedEvolutionChainSummaryList' },
    detail: {
      tags: ['evolution'],
      summary: 'List evolution chains',
      description:
        'Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.',
      operationId: 'evolution_chain_list',
    },
  })
  .get('/api/v2/evolution-chain/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.evolution_chain_retrieveParams,
    response: { 200: 'EvolutionChainDetail' },
    detail: {
      tags: ['evolution'],
      summary: 'Get evolution chain',
      description:
        'Evolution chains are essentially family trees. They start with the lowest stage within a family and detail evolution conditions for each as well as Pokémon they can evolve into up through the hierarchy.',
      operationId: 'evolution_chain_retrieve',
    },
  })
  .get('/api/v2/evolution-trigger', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.evolution_trigger_listQuery,
    response: { 200: 'PaginatedEvolutionTriggerSummaryList' },
    detail: {
      tags: ['evolution'],
      summary: 'List evolution triggers',
      description:
        'Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.',
      operationId: 'evolution_trigger_list',
    },
  })
  .get('/api/v2/evolution-trigger/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.evolution_trigger_retrieveParams,
    response: { 200: 'EvolutionTriggerDetail' },
    detail: {
      tags: ['evolution'],
      summary: 'Get evolution trigger',
      description:
        'Evolution triggers are the events and conditions that cause a Pokémon to evolve. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Methods_of_evolution) for greater detail.',
      operationId: 'evolution_trigger_retrieve',
    },
  })
  .get('/api/v2/evolution-variable', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.evolution_variable_listQuery,
    response: { 200: 'PaginatedEvolutionVariableSummaryList' },
    detail: {
      tags: ['evolution'],
      summary: 'List evolution variables',
      description:
        'Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.',
      operationId: 'evolution_variable_list',
    },
  })
  .get('/api/v2/evolution-variable/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.evolution_variable_retrieveParams,
    response: { 200: 'EvolutionVariableDetail' },
    detail: {
      tags: ['evolution'],
      summary: 'Get evolution variable',
      description:
        'Evolution variables represent parameters (such as Encryption Constant and Personality Value) used in boolean expressions for form-branching evolutions. Check out [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Personality_value) for greater detail.',
      operationId: 'evolution_variable_retrieve',
    },
  })
  .get('/api/v2/generation', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.generation_listQuery,
    response: { 200: 'PaginatedGenerationSummaryList' },
    detail: {
      tags: ['games'],
      summary: 'List genrations',
      description:
        'A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.',
      operationId: 'generation_list',
    },
  })
  .get('/api/v2/generation/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.generation_retrieveParams,
    response: { 200: 'GenerationDetail' },
    detail: {
      tags: ['games'],
      summary: 'Get genration',
      description:
        'A generation is a grouping of the Pokémon games that separates them based on the Pokémon they include. In each generation, a new set of Pokémon, Moves, Abilities and Types that did not exist in the previous generation are released.',
      operationId: 'generation_retrieve',
    },
  })
  .get('/api/v2/gender', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.gender_listQuery,
    response: { 200: 'PaginatedGenderSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List genders',
      description:
        'Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.',
      operationId: 'gender_list',
    },
  })
  .get('/api/v2/gender/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.gender_retrieveParams,
    response: { 200: 'GenderDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get gender',
      description:
        'Genders were introduced in Generation II for the purposes of breeding Pokémon but can also result in visual differences or even different evolutionary lines. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Gender) for greater detail.',
      operationId: 'gender_retrieve',
    },
  })
  .get('/api/v2/growth-rate', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.growth_rate_listQuery,
    response: { 200: 'PaginatedGrowthRateSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List growth rates',
      description:
        'Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.',
      operationId: 'growth_rate_list',
    },
  })
  .get('/api/v2/growth-rate/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.growth_rate_retrieveParams,
    response: { 200: 'GrowthRateDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get growth rate',
      description:
        'Growth rates are the speed with which Pokémon gain levels through experience. Check out [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Experience) for greater detail.',
      operationId: 'growth_rate_retrieve',
    },
  })
  .get('/api/v2/item', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.item_listQuery,
    response: { 200: 'PaginatedItemSummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List items',
      description:
        'An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.',
      operationId: 'item_list',
    },
  })
  .get('/api/v2/item/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.item_retrieveParams,
    response: { 200: 'ItemDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get item',
      description:
        'An item is an object in the games which the player can pick up, keep in their bag, and use in some manner. They have various uses, including healing, powering up, helping catch Pokémon, or to access a new area.',
      operationId: 'item_retrieve',
    },
  })
  .get('/api/v2/item-category', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.item_category_listQuery,
    response: { 200: 'PaginatedItemCategorySummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List item categories',
      description: 'Item categories determine where items will be placed in the players bag.',
      operationId: 'item_category_list',
    },
  })
  .get('/api/v2/item-category/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.item_category_retrieveParams,
    response: { 200: 'ItemCategoryDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get item category',
      description: 'Item categories determine where items will be placed in the players bag.',
      operationId: 'item_category_retrieve',
    },
  })
  .get('/api/v2/item-attribute', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.item_attribute_listQuery,
    response: { 200: 'PaginatedItemAttributeSummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List item attributes',
      description:
        'Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".',
      operationId: 'item_attribute_list',
    },
  })
  .get('/api/v2/item-attribute/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.item_attribute_retrieveParams,
    response: { 200: 'ItemAttributeDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get item attribute',
      description:
        'Item attributes define particular aspects of items, e.g."usable in battle" or "consumable".',
      operationId: 'item_attribute_retrieve',
    },
  })
  .get('/api/v2/item-fling-effect', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.item_fling_effect_listQuery,
    response: { 200: 'PaginatedItemFlingEffectSummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List item fling effects',
      description: 'The various effects of the move"Fling" when used with different items.',
      operationId: 'item_fling_effect_list',
    },
  })
  .get('/api/v2/item-fling-effect/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.item_fling_effect_retrieveParams,
    response: { 200: 'ItemFlingEffectDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get item fling effect',
      description: 'The various effects of the move"Fling" when used with different items.',
      operationId: 'item_fling_effect_retrieve',
    },
  })
  .get('/api/v2/item-pocket', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.item_pocket_listQuery,
    response: { 200: 'PaginatedItemPocketSummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List item pockets',
      description: 'Pockets within the players bag used for storing items by category.',
      operationId: 'item_pocket_list',
    },
  })
  .get('/api/v2/item-pocket/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.item_pocket_retrieveParams,
    response: { 200: 'ItemPocketDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get item pocket',
      description: 'Pockets within the players bag used for storing items by category.',
      operationId: 'item_pocket_retrieve',
    },
  })
  .get('/api/v2/currency', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.currency_listQuery,
    response: { 200: 'PaginatedCurrencySummaryList' },
    detail: {
      tags: ['items'],
      summary: 'List currencies',
      description: 'Currencies used to buy items.',
      operationId: 'currency_list',
    },
  })
  .get('/api/v2/currency/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.currency_retrieveParams,
    response: { 200: 'CurrencyDetail' },
    detail: {
      tags: ['items'],
      summary: 'Get currency',
      description: 'Currencies used to buy items.',
      operationId: 'currency_retrieve',
    },
  })
  .get('/api/v2/language', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.language_listQuery,
    response: { 200: 'PaginatedLanguageSummaryList' },
    detail: {
      tags: ['utility'],
      summary: 'List languages',
      description: 'Languages for translations of API resource information.',
      operationId: 'language_list',
    },
  })
  .get('/api/v2/language/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.language_retrieveParams,
    response: { 200: 'LanguageDetail' },
    detail: {
      tags: ['utility'],
      summary: 'Get language',
      description: 'Languages for translations of API resource information.',
      operationId: 'language_retrieve',
    },
  })
  .get('/api/v2/location', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.location_listQuery,
    response: { 200: 'PaginatedLocationSummaryList' },
    detail: {
      tags: ['location'],
      summary: 'List locations',
      description:
        'Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.',
      operationId: 'location_list',
    },
  })
  .get('/api/v2/location/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.location_retrieveParams,
    response: { 200: 'LocationDetail' },
    detail: {
      tags: ['location'],
      summary: 'Get location',
      description:
        'Locations that can be visited within the games. Locations make up sizable portions of regions, like cities or routes.',
      operationId: 'location_retrieve',
    },
  })
  .get('/api/v2/location-area', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.location_area_listQuery,
    response: { 200: 'PaginatedLocationAreaSummaryList' },
    detail: {
      tags: ['location'],
      summary: 'List location areas',
      description:
        'Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.',
      operationId: 'location_area_list',
    },
  })
  .get('/api/v2/location-area/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.location_area_retrieveParams,
    response: { 200: 'LocationAreaDetail' },
    detail: {
      tags: ['location'],
      summary: 'Get location area',
      description:
        'Location areas are sections of areas, such as floors in a building or cave. Each area has its own set of possible Pokémon encounters.',
      operationId: 'location_area_retrieve',
    },
  })
  .get('/api/v2/machine', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.machine_listQuery,
    response: { 200: 'PaginatedMachineSummaryList' },
    detail: {
      tags: ['machines'],
      summary: 'List machines',
      description:
        'Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.',
      operationId: 'machine_list',
    },
  })
  .get('/api/v2/machine/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.machine_retrieveParams,
    response: { 200: 'MachineDetail' },
    detail: {
      tags: ['machines'],
      summary: 'Get machine',
      description:
        'Machines are the representation of items that teach moves to Pokémon. They vary from version to version, so it is not certain that one specific TM or HM corresponds to a single Machine.',
      operationId: 'machine_retrieve',
    },
  })
  .get('/api/v2/move', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_listQuery,
    response: { 200: 'PaginatedMoveSummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List moves',
      description:
        'Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.',
      operationId: 'move_list',
    },
  })
  .get('/api/v2/move/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_retrieveParams,
    response: { 200: 'MoveDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move',
      description:
        'Moves are the skills of Pokémon in battle. In battle, a Pokémon uses one move each turn. Some moves (including those learned by Hidden Machine) can be used outside of battle as well, usually for the purpose of removing obstacles or exploring new areas.',
      operationId: 'move_retrieve',
    },
  })
  .get('/api/v2/move-ailment', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_ailment_listQuery,
    response: { 200: 'PaginatedMoveMetaAilmentSummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List move meta ailments',
      description:
        'Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.',
      operationId: 'move_ailment_list',
    },
  })
  .get('/api/v2/move-ailment/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_ailment_retrieveParams,
    response: { 200: 'MoveMetaAilmentDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move meta ailment',
      description:
        'Move Ailments are status conditions caused by moves used during battle. See [Bulbapedia](https://bulbapedia.bulbagarden.net/wiki/Status_condition) for greater detail.',
      operationId: 'move_ailment_retrieve',
    },
  })
  .get('/api/v2/move-battle-style', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_battle_style_listQuery,
    response: { 200: 'PaginatedMoveBattleStyleSummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List move battle styles',
      description:
        'Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.',
      operationId: 'move_battle_style_list',
    },
  })
  .get('/api/v2/move-battle-style/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_battle_style_retrieveParams,
    response: { 200: 'MoveBattleStyleDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move battle style',
      description:
        'Styles of moves when used in the Battle Palace. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Battle_Frontier_(Generation_III)) for greater detail.',
      operationId: 'move_battle_style_retrieve',
    },
  })
  .get('/api/v2/move-category', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_category_listQuery,
    response: { 200: 'PaginatedMoveMetaCategorySummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List move meta categories',
      description: 'Very general categories that loosely group move effects.',
      operationId: 'move_category_list',
    },
  })
  .get('/api/v2/move-category/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_category_retrieveParams,
    response: { 200: 'MoveMetaCategoryDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move meta category',
      description: 'Very general categories that loosely group move effects.',
      operationId: 'move_category_retrieve',
    },
  })
  .get('/api/v2/move-damage-class', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_damage_class_listQuery,
    response: { 200: 'PaginatedMoveDamageClassSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List move damage classes',
      description: 'Damage classes moves can have, e.g. physical, special, or non-damaging.',
      operationId: 'move_damage_class_list',
    },
  })
  .get('/api/v2/move-damage-class/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_damage_class_retrieveParams,
    response: { 200: 'MoveDamageClassDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get move damage class',
      description: 'Damage classes moves can have, e.g. physical, special, or non-damaging.',
      operationId: 'move_damage_class_retrieve',
    },
  })
  .get('/api/v2/move-learn-method', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_learn_method_listQuery,
    response: { 200: 'PaginatedMoveLearnMethodSummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List move learn methods',
      description: 'Methods by which Pokémon can learn moves.',
      operationId: 'move_learn_method_list',
    },
  })
  .get('/api/v2/move-learn-method/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_learn_method_retrieveParams,
    response: { 200: 'MoveLearnMethodDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move learn method',
      description: 'Methods by which Pokémon can learn moves.',
      operationId: 'move_learn_method_retrieve',
    },
  })
  .get('/api/v2/move-target', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.move_target_listQuery,
    response: { 200: 'PaginatedMoveTargetSummaryList' },
    detail: {
      tags: ['moves'],
      summary: 'List move targets',
      description:
        'Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.',
      operationId: 'move_target_list',
    },
  })
  .get('/api/v2/move-target/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.move_target_retrieveParams,
    response: { 200: 'MoveTargetDetail' },
    detail: {
      tags: ['moves'],
      summary: 'Get move target',
      description:
        'Targets moves can be directed at during battle. Targets can be Pokémon, environments or even other moves.',
      operationId: 'move_target_retrieve',
    },
  })
  .get('/api/v2/nature', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.nature_listQuery,
    response: { 200: 'PaginatedNatureSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List natures',
      description:
        "Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.",
      operationId: 'nature_list',
    },
  })
  .get('/api/v2/nature/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.nature_retrieveParams,
    response: { 200: 'NatureDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get nature',
      description:
        "Natures influence how a Pokémon's stats grow. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Nature) for greater detail.",
      operationId: 'nature_retrieve',
    },
  })
  .get('/api/v2/pal-park-area', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pal_park_area_listQuery,
    response: { 200: 'PaginatedPalParkAreaSummaryList' },
    detail: {
      tags: ['location'],
      summary: 'List pal park areas',
      description:
        "Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.",
      operationId: 'pal_park_area_list',
    },
  })
  .get('/api/v2/pal-park-area/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pal_park_area_retrieveParams,
    response: { 200: 'PalParkAreaDetail' },
    detail: {
      tags: ['location'],
      summary: 'Get pal park area',
      description:
        "Areas used for grouping Pokémon encounters in Pal Park. They're like habitats that are specific to Pal Park.",
      operationId: 'pal_park_area_retrieve',
    },
  })
  .get('/api/v2/pokedex', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokedex_listQuery,
    response: { 200: 'PaginatedPokedexSummaryList' },
    detail: {
      tags: ['games'],
      summary: 'List pokedex',
      description:
        'A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.',
      operationId: 'pokedex_list',
    },
  })
  .get('/api/v2/pokedex/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokedex_retrieveParams,
    response: { 200: 'PokedexDetail' },
    detail: {
      tags: ['games'],
      summary: 'Get pokedex',
      description:
        'A Pokédex is a handheld electronic encyclopedia device; one which is capable of recording and retaining information of the various Pokémon in a given region with the exception of the national dex and some smaller dexes related to portions of a region. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pokedex) for greater detail.',
      operationId: 'pokedex_retrieve',
    },
  })
  .get('/api/v2/pokemon', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_listQuery,
    response: { 200: 'PaginatedPokemonSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemon',
      description:
        'Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.',
      operationId: 'pokemon_list',
    },
  })
  .get('/api/v2/pokemon/:pokemon_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_retrieveParams,
    response: { 200: 'PokemonDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemon',
      description:
        'Pokémon are the creatures that inhabit the world of the Pokémon games. They can be caught using Pokéballs and trained by battling with other Pokémon. Each Pokémon belongs to a specific species but may take on a variant which makes it differ from other Pokémon of the same species, such as base stats, available abilities and typings. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9mon_(species)) for greater detail.',
      operationId: 'pokemon_retrieve',
    },
  })
  .get('/api/v2/pokemon-color', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_color_listQuery,
    response: { 200: 'PaginatedPokemonColorSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemon colors',
      description:
        "Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.",
      operationId: 'pokemon_color_list',
    },
  })
  .get('/api/v2/pokemon-color/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_color_retrieveParams,
    response: { 200: 'PokemonColorDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemon color',
      description:
        "Colors used for sorting Pokémon in a Pokédex. The color listed in the Pokédex is usually the color most apparent or covering each Pokémon's body. No orange category exists; Pokémon that are primarily orange are listed as red or brown.",
      operationId: 'pokemon_color_retrieve',
    },
  })
  .get('/api/v2/pokemon-form', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_form_listQuery,
    response: { 200: 'PaginatedPokemonFormSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemon forms',
      description:
        "Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.",
      operationId: 'pokemon_form_list',
    },
  })
  .get('/api/v2/pokemon-form/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_form_retrieveParams,
    response: { 200: 'PokemonFormDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemon form',
      description:
        "Some Pokémon may appear in one of multiple, visually different forms. These differences are purely cosmetic. For variations within a Pokémon species, which do differ in more than just visuals, the 'Pokémon' entity is used to represent such a variety.",
      operationId: 'pokemon_form_retrieve',
    },
  })
  .get('/api/v2/pokemon-habitat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_habitat_listQuery,
    response: { 200: 'PaginatedPokemonHabitatSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemom habitas',
      description:
        'Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.',
      operationId: 'pokemon_habitat_list',
    },
  })
  .get('/api/v2/pokemon-habitat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_habitat_retrieveParams,
    response: { 200: 'PokemonHabitatDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemom habita',
      description:
        'Habitats are generally different terrain Pokémon can be found in but can also be areas designated for rare or legendary Pokémon.',
      operationId: 'pokemon_habitat_retrieve',
    },
  })
  .get('/api/v2/pokemon-shape', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_shape_listQuery,
    response: { 200: 'PaginatedPokemonShapeSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemon shapes',
      description: 'Shapes used for sorting Pokémon in a Pokédex.',
      operationId: 'pokemon_shape_list',
    },
  })
  .get('/api/v2/pokemon-shape/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_shape_retrieveParams,
    response: { 200: 'PokemonShapeDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemon shape',
      description: 'Shapes used for sorting Pokémon in a Pokédex.',
      operationId: 'pokemon_shape_retrieve',
    },
  })
  .get('/api/v2/pokemon-species', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokemon_species_listQuery,
    response: { 200: 'PaginatedPokemonSpeciesSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokemon species',
      description:
        'A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.',
      operationId: 'pokemon_species_list',
    },
  })
  .get('/api/v2/pokemon-species/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_species_retrieveParams,
    response: { 200: 'PokemonSpeciesDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokemon species',
      description:
        'A Pokémon Species forms the basis for at least one Pokémon. Attributes of a Pokémon species are shared across all varieties of Pokémon within the species. A good example is Wormadam; Wormadam is the species which can be found in three different varieties, Wormadam-Trash, Wormadam-Sandy and Wormadam-Plant.',
      operationId: 'pokemon_species_retrieve',
    },
  })
  .get('/api/v2/pokeathlon-stat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.pokeathlon_stat_listQuery,
    response: { 200: 'PaginatedPokeathlonStatSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List pokeathlon stats',
      description:
        "Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.",
      operationId: 'pokeathlon_stat_list',
    },
  })
  .get('/api/v2/pokeathlon-stat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokeathlon_stat_retrieveParams,
    response: { 200: 'PokeathlonStatDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get pokeathlon stat',
      description:
        "Pokeathlon Stats are different attributes of a Pokémon's performance in Pokéathlons. In Pokéathlons, competitions happen on different courses; one for each of the different Pokéathlon stats. See [Bulbapedia](http://bulbapedia.bulbagarden.net/wiki/Pok%C3%A9athlon) for greater detail.",
      operationId: 'pokeathlon_stat_retrieve',
    },
  })
  .get('/api/v2/region', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.region_listQuery,
    response: { 200: 'PaginatedRegionSummaryList' },
    detail: {
      tags: ['location'],
      summary: 'List regions',
      description:
        'A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.',
      operationId: 'region_list',
    },
  })
  .get('/api/v2/region/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.region_retrieveParams,
    response: { 200: 'RegionDetail' },
    detail: {
      tags: ['location'],
      summary: 'Get region',
      description:
        'A region is an organized area of the Pokémon world. Most often, the main difference between regions is the species of Pokémon that can be encountered within them.',
      operationId: 'region_retrieve',
    },
  })
  .get('/api/v2/stat', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.stat_listQuery,
    response: { 200: 'PaginatedStatSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List stats',
      description:
        'Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.',
      operationId: 'stat_list',
    },
  })
  .get('/api/v2/stat/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.stat_retrieveParams,
    response: { 200: 'StatDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get stat',
      description:
        'Stats determine certain aspects of battles. Each Pokémon has a value for each stat which grows as they gain levels and can be altered momentarily by effects in battles.',
      operationId: 'stat_retrieve',
    },
  })
  .get('/api/v2/super-contest-effect', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.super_contest_effect_listQuery,
    response: { 200: 'PaginatedSuperContestEffectSummaryList' },
    detail: {
      tags: ['contests'],
      summary: 'List super contest effects',
      description:
        'Super contest effects refer to the effects of moves when used in super contests.',
      operationId: 'super_contest_effect_list',
    },
  })
  .get('/api/v2/super-contest-effect/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.super_contest_effect_retrieveParams,
    response: { 200: 'SuperContestEffectDetail' },
    detail: {
      tags: ['contests'],
      summary: 'Get super contest effect',
      description:
        'Super contest effects refer to the effects of moves when used in super contests.',
      operationId: 'super_contest_effect_retrieve',
    },
  })
  .get('/api/v2/type', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.type_listQuery,
    response: { 200: 'PaginatedTypeSummaryList' },
    detail: {
      tags: ['pokemon'],
      summary: 'List types',
      description:
        'Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.',
      operationId: 'type_list',
    },
  })
  .get('/api/v2/type/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.type_retrieveParams,
    response: { 200: 'TypeDetail' },
    detail: {
      tags: ['pokemon'],
      summary: 'Get types',
      description:
        'Types are properties for Pokémon and their moves. Each type has three properties: which types of Pokémon it is super effective against, which types of Pokémon it is not very effective against, and which types of Pokémon it is completely ineffective against.',
      operationId: 'type_retrieve',
    },
  })
  .get('/api/v2/version', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.version_listQuery,
    response: { 200: 'PaginatedVersionSummaryList' },
    detail: {
      tags: ['games'],
      summary: 'List versions',
      description: 'Versions of the games, e.g., Red, Blue or Yellow.',
      operationId: 'version_list',
    },
  })
  .get('/api/v2/version/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.version_retrieveParams,
    response: { 200: 'VersionDetail' },
    detail: {
      tags: ['games'],
      summary: 'Get version',
      description: 'Versions of the games, e.g., Red, Blue or Yellow.',
      operationId: 'version_retrieve',
    },
  })
  .get('/api/v2/version-group', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.version_group_listQuery,
    response: { 200: 'PaginatedVersionGroupSummaryList' },
    detail: {
      tags: ['games'],
      summary: 'List version groups',
      description: 'Version groups categorize highly similar versions of the games.',
      operationId: 'version_group_list',
    },
  })
  .get('/api/v2/version-group/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.version_group_retrieveParams,
    response: { 200: 'VersionGroupDetail' },
    detail: {
      tags: ['games'],
      summary: 'Get version group',
      description: 'Version groups categorize highly similar versions of the games.',
      operationId: 'version_group_retrieve',
    },
  })
  .get('/api/v2/pokemon/:pokemon_id/encounters', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.pokemon_encounters_listParams,
    response: { 200: ApiModel.pokemon_encounters_listResponse200 },
    detail: {
      tags: ['encounters'],
      summary: 'Get pokemon encounter',
      description: 'Handles Pokemon Encounters as a sub-resource.',
      operationId: 'pokemon_encounters_list',
    },
  })
