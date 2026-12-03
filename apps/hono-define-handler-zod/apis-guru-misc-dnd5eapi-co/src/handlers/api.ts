import { Hono } from 'hono'
import {
  getApiHandler,
  getApiAbilityScoresIndexHandler,
  getApiAlignmentsIndexHandler,
  getApiBackgroundsIndexHandler,
  getApiClassesIndexHandler,
  getApiClassesIndexFeaturesHandler,
  getApiClassesIndexLevelsHandler,
  getApiClassesIndexLevelsClassLevelHandler,
  getApiClassesIndexLevelsClassLevelFeaturesHandler,
  getApiClassesIndexLevelsSpellLevelSpellsHandler,
  getApiClassesIndexMultiClassingHandler,
  getApiClassesIndexProficienciesHandler,
  getApiClassesIndexSpellcastingHandler,
  getApiClassesIndexSpellsHandler,
  getApiClassesIndexSubclassesHandler,
  getApiConditionsIndexHandler,
  getApiDamageTypesIndexHandler,
  getApiEquipmentCategoriesIndexHandler,
  getApiEquipmentIndexHandler,
  getApiFeatsIndexHandler,
  getApiFeaturesIndexHandler,
  getApiLanguagesIndexHandler,
  getApiMagicItemsIndexHandler,
  getApiMagicSchoolsIndexHandler,
  getApiMonstersHandler,
  getApiMonstersIndexHandler,
  getApiProficienciesIndexHandler,
  getApiRacesIndexHandler,
  getApiRacesIndexProficienciesHandler,
  getApiRacesIndexSubracesHandler,
  getApiRacesIndexTraitsHandler,
  getApiRuleSectionsIndexHandler,
  getApiRulesIndexHandler,
  getApiSkillsIndexHandler,
  getApiSpellsHandler,
  getApiSpellsIndexHandler,
  getApiSubclassesIndexHandler,
  getApiSubclassesIndexFeaturesHandler,
  getApiSubclassesIndexLevelsHandler,
  getApiSubclassesIndexLevelsSubclassLevelHandler,
  getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler,
  getApiSubracesIndexHandler,
  getApiSubracesIndexProficienciesHandler,
  getApiSubracesIndexTraitsHandler,
  getApiTraitsIndexHandler,
  getApiWeaponPropertiesIndexHandler,
  getApiEndpointHandler,
} from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api',
    getApiHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/ability-scores/:index',
    getApiAbilityScoresIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/alignments/:index',
    getApiAlignmentsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/backgrounds/:index',
    getApiBackgroundsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index',
    getApiClassesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/features',
    getApiClassesIndexFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/levels',
    getApiClassesIndexLevelsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    getApiClassesIndexLevelsClassLevelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    getApiClassesIndexLevelsClassLevelFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    getApiClassesIndexLevelsSpellLevelSpellsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/multi-classing',
    getApiClassesIndexMultiClassingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/proficiencies',
    getApiClassesIndexProficienciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/spellcasting',
    getApiClassesIndexSpellcastingHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/spells',
    getApiClassesIndexSpellsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/classes/:index/subclasses',
    getApiClassesIndexSubclassesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/conditions/:index',
    getApiConditionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/damage-types/:index',
    getApiDamageTypesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/equipment-categories/:index',
    getApiEquipmentCategoriesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/equipment/:index',
    getApiEquipmentIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/feats/:index',
    getApiFeatsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/features/:index',
    getApiFeaturesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/languages/:index',
    getApiLanguagesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/magic-items/:index',
    getApiMagicItemsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/magic-schools/:index',
    getApiMagicSchoolsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monsters',
    getApiMonstersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/monsters/:index',
    getApiMonstersIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/proficiencies/:index',
    getApiProficienciesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/races/:index',
    getApiRacesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/races/:index/proficiencies',
    getApiRacesIndexProficienciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/races/:index/subraces',
    getApiRacesIndexSubracesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/races/:index/traits',
    getApiRacesIndexTraitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rule-sections/:index',
    getApiRuleSectionsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/rules/:index',
    getApiRulesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/skills/:index',
    getApiSkillsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spells',
    getApiSpellsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/spells/:index',
    getApiSpellsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subclasses/:index',
    getApiSubclassesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subclasses/:index/features',
    getApiSubclassesIndexFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subclasses/:index/levels',
    getApiSubclassesIndexLevelsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    getApiSubclassesIndexLevelsSubclassLevelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    getApiSubclassesIndexLevelsSubclassLevelFeaturesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subraces/:index',
    getApiSubracesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subraces/:index/proficiencies',
    getApiSubracesIndexProficienciesHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/subraces/:index/traits',
    getApiSubracesIndexTraitsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/traits/:index',
    getApiTraitsIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/weapon-properties/:index',
    getApiWeaponPropertiesIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/:endpoint',
    getApiEndpointHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
