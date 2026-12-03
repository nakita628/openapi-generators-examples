import { Elysia } from 'elysia'
import {
  APIReferenceSchema,
  APIReferenceListSchema,
  AbilityBonusSchema,
  AbilityScoreSchema,
  AlignmentSchema,
  AreaOfEffectSchema,
  ArmorSchema,
  BackgroundSchema,
  ChoiceSchema,
  ClassSchema,
  ClassLevelSchema,
  ConditionSchema,
  CostSchema,
  DCSchema,
  DamageSchema,
  DamageAtCharacterLevelSchema,
  DamageAtSlotLevelSchema,
  DamageTypeSchema,
  EquipmentSchema,
  EquipmentCategorySchema,
  EquipmentPackSchema,
  FeatSchema,
  FeatureSchema,
  GearSchema,
  LanguageSchema,
  MagicItemSchema,
  MagicSchoolSchema,
  MonsterSchema,
  MulticlassingSchema,
  OptionSchema,
  OptionSetSchema,
  PrerequisiteSchema,
  ProficiencySchema,
  RaceSchema,
  ResourceDescriptionSchema,
  RuleSchema,
  RuleSectionSchema,
  SkillSchema,
  SpellSchema,
  SpellPrerequisiteSchema,
  SpellcastingSchema,
  SubclassSchema,
  SubclassLevelSchema,
  SubclassLevelResourceSchema,
  SubraceSchema,
  TraitSchema,
  WeaponSchema,
  WeaponPropertySchema,
  ErrorResponseSchema,
} from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({
    APIReference: APIReferenceSchema,
    APIReferenceList: APIReferenceListSchema,
    AbilityBonus: AbilityBonusSchema,
    AbilityScore: AbilityScoreSchema,
    Alignment: AlignmentSchema,
    AreaOfEffect: AreaOfEffectSchema,
    Armor: ArmorSchema,
    Background: BackgroundSchema,
    Choice: ChoiceSchema,
    Class: ClassSchema,
    ClassLevel: ClassLevelSchema,
    Condition: ConditionSchema,
    Cost: CostSchema,
    DC: DCSchema,
    Damage: DamageSchema,
    DamageAtCharacterLevel: DamageAtCharacterLevelSchema,
    DamageAtSlotLevel: DamageAtSlotLevelSchema,
    DamageType: DamageTypeSchema,
    Equipment: EquipmentSchema,
    EquipmentCategory: EquipmentCategorySchema,
    EquipmentPack: EquipmentPackSchema,
    Feat: FeatSchema,
    Feature: FeatureSchema,
    Gear: GearSchema,
    Language: LanguageSchema,
    MagicItem: MagicItemSchema,
    MagicSchool: MagicSchoolSchema,
    Monster: MonsterSchema,
    Multiclassing: MulticlassingSchema,
    Option: OptionSchema,
    OptionSet: OptionSetSchema,
    Prerequisite: PrerequisiteSchema,
    Proficiency: ProficiencySchema,
    Race: RaceSchema,
    ResourceDescription: ResourceDescriptionSchema,
    Rule: RuleSchema,
    RuleSection: RuleSectionSchema,
    Skill: SkillSchema,
    Spell: SpellSchema,
    SpellPrerequisite: SpellPrerequisiteSchema,
    Spellcasting: SpellcastingSchema,
    Subclass: SubclassSchema,
    SubclassLevel: SubclassLevelSchema,
    SubclassLevelResource: SubclassLevelResourceSchema,
    Subrace: SubraceSchema,
    Trait: TraitSchema,
    Weapon: WeaponSchema,
    WeaponProperty: WeaponPropertySchema,
    ErrorResponse: ErrorResponseSchema,
  })
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.getApiResponse200 },
    detail: {
      tags: ['Common'],
      summary: 'Get all resource URLs.',
      description:
        "Making a request to the API's base URL returns an object containing available endpoints.",
      operationId: 'getApi',
    },
  })
  .get('/api/ability-scores/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAbilityScoresByIndexParams,
    response: { 200: 'AbilityScore' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get an ability score by index.',
      description:
        "# Ability Score\n\nRepresents one of the six abilities that describes a creature's physical and mental characteristics. The three main rolls of the game - the ability check, the saving throw, and the attack roll - rely on the ability scores. [[SRD p76](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=76)]\n",
      operationId: 'getApiAbilityScoresByIndex',
    },
  })
  .get('/api/alignments/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiAlignmentsByIndexParams,
    response: { 200: 'Alignment' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get an alignment by index.',
      description:
        '# Alignment\n\nA typical creature in the game world has an alignment, which broadly describes its moral and personal attitudes. Alignment is a combination of two factors: one identifies morality (good, evil, or neutral), and the other describes attitudes toward society and order (lawful, chaotic, or neutral). Thus, nine distinct alignments define the possible combinations.[[SRD p58](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=58)]\n',
      operationId: 'getApiAlignmentsByIndex',
    },
  })
  .get('/api/backgrounds/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiBackgroundsByIndexParams,
    response: { 200: 'Background' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get a background by index.',
      description:
        "# Background\n\nEvery story has a beginning. Your character's background reveals where you came from, how you became an adventurer, and your place in the world. Choosing a background provides you with important story cues about your character's identity. [[SRD p60](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=60)]\n\n_Note:_ acolyte is the only background included in the SRD.\n",
      operationId: 'getApiBackgroundsByIndex',
    },
  })
  .get('/api/classes/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexParams,
    response: { 200: 'Class' },
    detail: {
      tags: ['Class'],
      summary: 'Get a class by index.',
      description:
        "# Class\n\nA character class is a fundamental part of the identity and nature of\ncharacters in the Dungeons & Dragons role-playing game. A character's\ncapabilities, strengths, and weaknesses are largely defined by its class.\nA character's class affects a character's available skills and abilities. [[SRD p8-55](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=8)]\n",
      operationId: 'getApiClassesByIndex',
    },
  })
  .get('/api/classes/:index/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexFeaturesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Resource Lists'],
      summary: 'Get features available for a class.',
      operationId: 'getApiClassesByIndexFeatures',
    },
  })
  .get('/api/classes/:index/levels', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexLevelsParams,
    query: ApiModel.getApiClassesByIndexLevelsQuery,
    response: { 200: ApiModel.getApiClassesByIndexLevelsResponse200 },
    detail: {
      tags: ['Class Levels'],
      summary: 'Get all level resources for a class.',
      operationId: 'getApiClassesByIndexLevels',
    },
  })
  .get('/api/classes/:index/levels/:class_level', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexLevelsByClass_levelParams,
    response: { 200: 'ClassLevel' },
    detail: {
      tags: ['Class Levels'],
      summary: 'Get level resource for a class and level.',
      operationId: 'getApiClassesByIndexLevelsByClass_level',
    },
  })
  .get('/api/classes/:index/levels/:class_level/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexLevelsByClass_levelFeaturesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Levels'],
      summary: 'Get features available to a class at the requested level.',
      operationId: 'getApiClassesByIndexLevelsByClass_levelFeatures',
    },
  })
  .get('/api/classes/:index/levels/:class_level/spells', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexLevelsByClass_levelSpellsParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Levels'],
      summary: 'Get spells of the requested level available to the class.',
      operationId: 'getApiClassesByIndexLevelsByClass_levelSpells',
    },
  })
  .get('/api/classes/:index/multi-classing', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexMultiClassingParams,
    response: { 200: 'Multiclassing' },
    detail: {
      tags: ['Class'],
      summary: 'Get multiclassing resource for a class.',
      operationId: 'getApiClassesByIndexMultiClassing',
    },
  })
  .get('/api/classes/:index/proficiencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexProficienciesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Resource Lists'],
      summary: 'Get proficiencies available for a class.',
      operationId: 'getApiClassesByIndexProficiencies',
    },
  })
  .get('/api/classes/:index/spellcasting', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexSpellcastingParams,
    response: { 200: 'Spellcasting', 404: 'ErrorResponse' },
    detail: {
      tags: ['Class'],
      summary: 'Get spellcasting info for a class.',
      operationId: 'getApiClassesByIndexSpellcasting',
    },
  })
  .get('/api/classes/:index/spells', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexSpellsParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Resource Lists'],
      summary: 'Get spells available for a class.',
      operationId: 'getApiClassesByIndexSpells',
    },
  })
  .get('/api/classes/:index/subclasses', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiClassesByIndexSubclassesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Class Resource Lists'],
      summary: 'Get subclasses available for a class.',
      operationId: 'getApiClassesByIndexSubclasses',
    },
  })
  .get('/api/conditions/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiConditionsByIndexParams,
    response: { 200: 'Condition' },
    detail: {
      tags: ['Game Mechanics'],
      summary: 'Get a condition by index.',
      description:
        '# Condition\n\nA condition alters a creature’s capabilities in a variety of ways and can \narise as a result of a spell, a class feature, a monster’s attack, or other \neffect. Most conditions, such as blinded, are impairments, but a few, such \nas invisible, can be advantageous.\n',
      operationId: 'getApiConditionsByIndex',
    },
  })
  .get('/api/damage-types/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiDamageTypesByIndexParams,
    response: { 200: 'DamageType' },
    detail: {
      tags: ['Game Mechanics'],
      summary: 'Get a damage type by index.',
      description:
        '# Damage type\n\nDifferent attacks, damaging spells, and other harmful effects deal different \ntypes of damage. Damage types have no rules of their own, but other rules, \nsuch as damage resistance, rely on the types.\n',
      operationId: 'getApiDamageTypesByIndex',
    },
  })
  .get('/api/equipment-categories/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiEquipmentCategoriesByIndexParams,
    response: { 200: 'EquipmentCategory' },
    detail: {
      tags: ['Equipment'],
      summary: 'Get an equipment category by index.',
      description: 'These are the categories that various equipment fall under.',
      operationId: 'getApiEquipmentCategoriesByIndex',
    },
  })
  .get('/api/equipment/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiEquipmentByIndexParams,
    response: { 200: 'Equipment' },
    detail: {
      tags: ['Equipment'],
      summary: 'Get an equipment item by index.',
      description:
        '# Equipment\n\nOpportunities abound to find treasure, equipment, weapons, armor, and more \nin the dungeons you explore. Normally, you can sell your treasures and \ntrinkets when you return to a town or other settlement, provided that you \ncan find buyers and merchants interested in your loot.\n',
      operationId: 'getApiEquipmentByIndex',
    },
  })
  .get('/api/feats/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiFeatsByIndexParams,
    response: { 200: 'Feat' },
    detail: {
      tags: ['Feats'],
      summary: 'Get a feat by index.',
      description:
        '# Feat \n\nA feat is a boon a character can receive at level up instead of an ability score increase.\n',
      operationId: 'getApiFeatsByIndex',
    },
  })
  .get('/api/features/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiFeaturesByIndexParams,
    response: { 200: 'Feature' },
    detail: {
      tags: ['Features'],
      summary: 'Get a feature by index.',
      description:
        '# Feature \n\nWhen you gain a new level in a class, you get its features for that level. \nYou don’t, however, receive the class’s starting Equipment, and a few \nfeatures have additional rules when you’re multiclassing: Channel Divinity, \nExtra Attack, Unarmored Defense, and Spellcasting.\n',
      operationId: 'getApiFeaturesByIndex',
    },
  })
  .get('/api/languages/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiLanguagesByIndexParams,
    response: { 200: 'Language' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get a language by index.',
      description:
        '# Language\n\nYour race indicates the languages your character can speak by default, and your background might give you access to one or more additional languages of your choice. [[SRD p59](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=59)]\n',
      operationId: 'getApiLanguagesByIndex',
    },
  })
  .get('/api/magic-items/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMagicItemsByIndexParams,
    response: { 200: 'MagicItem' },
    detail: {
      tags: ['Equipment'],
      summary: 'Get a magic item by index.',
      description: 'These are the various magic items you can find in the game.',
      operationId: 'getApiMagicItemsByIndex',
    },
  })
  .get('/api/magic-schools/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMagicSchoolsByIndexParams,
    response: { 200: 'MagicSchool' },
    detail: {
      tags: ['Game Mechanics'],
      summary: 'Get a magic school by index.',
      description:
        '# Magic School\n\nAcademies of magic group spells into eight categories called schools of \nmagic. Scholars, particularly wizards, apply these categories to all spells, \nbelieving that all magic functions in essentially the same way, whether it \nderives from rigorous study or is bestowed by a deity.\n',
      operationId: 'getApiMagicSchoolsByIndex',
    },
  })
  .get('/api/monsters', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiMonstersQuery,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Monsters'],
      summary: 'Get list of monsters with optional filtering',
      operationId: 'getApiMonsters',
    },
  })
  .get('/api/monsters/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiMonstersByIndexParams,
    response: { 200: 'Monster' },
    detail: {
      tags: ['Monsters'],
      summary: 'Get monster by index.',
      operationId: 'getApiMonstersByIndex',
    },
  })
  .get('/api/proficiencies/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiProficienciesByIndexParams,
    response: { 200: 'Proficiency' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get a proficiency by index.',
      description:
        '# Proficiency \n\nBy virtue of race, class, and background a character is proficient at using certain skills, weapons, and equipment. Characters can also gain additional proficiencies at higher levels or by multiclassing. A characters starting proficiencies are determined during character creation.\n',
      operationId: 'getApiProficienciesByIndex',
    },
  })
  .get('/api/races/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRacesByIndexParams,
    response: { 200: 'Race' },
    detail: {
      tags: ['Races'],
      summary: 'Get a race by index.',
      description:
        'Each race grants your character ability and skill bonuses as well as racial traits.',
      operationId: 'getApiRacesByIndex',
    },
  })
  .get('/api/races/:index/proficiencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRacesByIndexProficienciesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Races'],
      summary: 'Get proficiencies available for a race.',
      operationId: 'getApiRacesByIndexProficiencies',
    },
  })
  .get('/api/races/:index/subraces', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRacesByIndexSubracesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Races'],
      summary: 'Get subraces available for a race.',
      operationId: 'getApiRacesByIndexSubraces',
    },
  })
  .get('/api/races/:index/traits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRacesByIndexTraitsParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Races'],
      summary: 'Get traits available for a race.',
      operationId: 'getApiRacesByIndexTraits',
    },
  })
  .get('/api/rule-sections/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRuleSectionsByIndexParams,
    response: { 200: 'RuleSection' },
    detail: {
      tags: ['Rules'],
      summary: 'Get a rule section by index.',
      description:
        'Rule sections represent a sub-heading and text that can be found underneath a rule heading in the SRD.',
      operationId: 'getApiRuleSectionsByIndex',
    },
  })
  .get('/api/rules/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiRulesByIndexParams,
    response: { 200: 'Rule' },
    detail: {
      tags: ['Rules'],
      summary: 'Get a rule by index.',
      description:
        '# Rule \n\nRules are pages in the SRD that document the mechanics of Dungeons and Dragons. \nRules have descriptions which is the text directly underneath the rule heading \nin the SRD. Rules also have subsections for each heading underneath the rule in the SRD.\n',
      operationId: 'getApiRulesByIndex',
    },
  })
  .get('/api/skills/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSkillsByIndexParams,
    response: { 200: 'Skill' },
    detail: {
      tags: ['Character Data'],
      summary: 'Get a skill by index.',
      description:
        "# Skill\n\nEach ability covers a broad range of capabilities, including skills that a character or a monster can be proficient in. A skill represents a specific aspect of an ability score, and an individual's proficiency in a skill demonstrates a focus on that aspect. [[SRD p77](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=77)]\n",
      operationId: 'getApiSkillsByIndex',
    },
  })
  .get('/api/spells', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getApiSpellsQuery,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Spells'],
      summary: 'Get list of spells with optional filtering.',
      operationId: 'getApiSpells',
    },
  })
  .get('/api/spells/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSpellsByIndexParams,
    response: { 200: 'Spell' },
    detail: {
      tags: ['Spells'],
      summary: 'Get a spell by index.',
      operationId: 'getApiSpellsByIndex',
    },
  })
  .get('/api/subclasses/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubclassesByIndexParams,
    response: { 200: 'Subclass' },
    detail: {
      tags: ['Subclasses'],
      summary: 'Get a subclass by index.',
      description: 'Subclasses reflect the different paths a class may take as levels are gained.',
      operationId: 'getApiSubclassesByIndex',
    },
  })
  .get('/api/subclasses/:index/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubclassesByIndexFeaturesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Subclasses'],
      summary: 'Get features available for a subclass.',
      operationId: 'getApiSubclassesByIndexFeatures',
    },
  })
  .get('/api/subclasses/:index/levels', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubclassesByIndexLevelsParams,
    response: { 200: ApiModel.getApiSubclassesByIndexLevelsResponse200 },
    detail: {
      tags: ['Subclasses'],
      summary: 'Get all level resources for a subclass.',
      operationId: 'getApiSubclassesByIndexLevels',
    },
  })
  .get('/api/subclasses/:index/levels/:subclass_level', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubclassesByIndexLevelsBySubclass_levelParams,
    response: { 200: 'SubclassLevel' },
    detail: {
      tags: ['Subclasses'],
      summary: 'Get level resources for a subclass and level.',
      operationId: 'getApiSubclassesByIndexLevelsBySubclass_level',
    },
  })
  .get('/api/subclasses/:index/levels/:subclass_level/features', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubclassesByIndexLevelsBySubclass_levelFeaturesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Subclasses'],
      summary: 'Get features of the requested spell level available to the class.',
      operationId: 'getApiSubclassesByIndexLevelsBySubclass_levelFeatures',
    },
  })
  .get('/api/subraces/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubracesByIndexParams,
    response: { 200: 'Subrace' },
    detail: {
      tags: ['Subraces'],
      summary: 'Get a subrace by index.',
      description: 'Subraces reflect the different varieties of a certain parent race.',
      operationId: 'getApiSubracesByIndex',
    },
  })
  .get('/api/subraces/:index/proficiencies', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubracesByIndexProficienciesParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Subraces'],
      summary: 'Get proficiences available for a subrace.',
      operationId: 'getApiSubracesByIndexProficiencies',
    },
  })
  .get('/api/subraces/:index/traits', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiSubracesByIndexTraitsParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Subraces'],
      summary: 'Get traits available for a subrace.',
      operationId: 'getApiSubracesByIndexTraits',
    },
  })
  .get('/api/traits/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiTraitsByIndexParams,
    response: { 200: 'Trait' },
    detail: {
      tags: ['Traits'],
      summary: 'Get a trait by index.',
      operationId: 'getApiTraitsByIndex',
    },
  })
  .get('/api/weapon-properties/:index', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiWeaponPropertiesByIndexParams,
    response: { 200: 'WeaponProperty' },
    detail: {
      tags: ['Equipment'],
      summary: 'Get a weapon property by index.',
      operationId: 'getApiWeaponPropertiesByIndex',
    },
  })
  .get('/api/:endpoint', ({ params }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiByEndpointParams,
    response: { 200: 'APIReferenceList' },
    detail: {
      tags: ['Common'],
      summary: 'Get list of all available resources for an endpoint.',
      description:
        'Currently only the [`/spells`](#get-/api/spells) and [`/monsters`](#get-/api/monsters) endpoints support filtering with query parameters. Use of these query parameters is documented under the respective [Spells](#tag--Spells) and [Monsters](#tag--Monsters) sections.\n',
      operationId: 'getApiByEndpoint',
    },
  })
