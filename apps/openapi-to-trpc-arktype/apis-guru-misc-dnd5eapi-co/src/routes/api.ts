import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  APIReferenceListSchema,
  AbilityScoreSchema,
  AlignmentSchema,
  BackgroundSchema,
  ClassLevelSchema,
  ClassSchema,
  ConditionSchema,
  DamageTypeSchema,
  EquipmentCategorySchema,
  EquipmentSchema,
  FeatSchema,
  FeatureSchema,
  LanguageSchema,
  MagicItemSchema,
  MagicSchoolSchema,
  MonsterSchema,
  MulticlassingSchema,
  ProficiencySchema,
  RaceSchema,
  RuleSchema,
  RuleSectionSchema,
  SkillSchema,
  SpellSchema,
  SpellcastingSchema,
  SubclassLevelResourceSchema,
  SubclassLevelSchema,
  SubclassSchema,
  SubraceSchema,
  TraitSchema,
  WeaponPropertySchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApi: t.procedure.output(type({ '[string]': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiAbilityScoresIndex: t.procedure
    .input(type({ index: "'cha' | 'con' | 'dex' | 'int' | 'str' | 'wis'" }))
    .output(AbilityScoreSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAlignmentsIndex: t.procedure
    .input(
      type({
        index:
          "'chaotic-neutral' | 'chaotic-evil' | 'chaotic-good' | 'lawful-neutral' | 'lawful-evil' | 'lawful-good' | 'neutral' | 'neutral-evil' | 'neutral-good'",
      }),
    )
    .output(AlignmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBackgroundsIndex: t.procedure
    .input(type({ index: "'acolyte'" }))
    .output(BackgroundSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndex: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(ClassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexFeatures: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevels: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        'subclass?': 'string',
      }),
    )
    .output(type(ClassLevelSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevel: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        class_level: 'number >= 0 & number <= 20',
      }),
    )
    .output(ClassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsClassLevelFeatures: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        class_level: 'number >= 0 & number <= 20',
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexLevelsSpellLevelSpells: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        spell_level: 'number >= 1 & number <= 9',
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexMultiClassing: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(MulticlassingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexProficiencies: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpellcasting: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(SpellcastingSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSpells: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClassesIndexSubclasses: t.procedure
    .input(
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConditionsIndex: t.procedure
    .input(
      type({
        index:
          "'blinded' | 'charmed' | 'deafened' | 'exhaustion' | 'frightened' | 'grappled' | 'incapacitated' | 'invisible' | 'paralyzed' | 'petrified' | 'poisoned' | 'prone' | 'restrained' | 'stunned' | 'unconscious'",
      }),
    )
    .output(ConditionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDamageTypesIndex: t.procedure
    .input(
      type({
        index:
          "'acid' | 'bludgeoning' | 'cold' | 'fire' | 'force' | 'lightning' | 'necrotic' | 'piercing' | 'poison' | 'psychic' | 'radiant' | 'slashing' | 'thunder'",
      }),
    )
    .output(DamageTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentCategoriesIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(EquipmentCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEquipmentIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(EquipmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeatsIndex: t.procedure
    .input(type({ index: "'grappler'" }))
    .output(FeatSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeaturesIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(FeatureSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLanguagesIndex: t.procedure
    .input(
      type({
        index:
          "'abyssal' | 'celestial' | 'common' | 'deep-speech' | 'draconic' | 'dwarvish' | 'elvish' | 'giant' | 'gnomish' | 'goblin' | 'halfling' | 'infernal' | 'orc' | 'primordial' | 'sylvan' | 'undercommon'",
      }),
    )
    .output(LanguageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicItemsIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(MagicItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMagicSchoolsIndex: t.procedure
    .input(
      type({
        index:
          "'abjuration' | 'conjuration' | 'divination' | 'enchantment' | 'evocation' | 'illusion' | 'necromancy' | 'transmutation'",
      }),
    )
    .output(MagicSchoolSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonsters: t.procedure
    .input(type({ 'challenge_rating?': 'number[]' }))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMonstersIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(MonsterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProficienciesIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(ProficiencySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndex: t.procedure
    .input(
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    )
    .output(RaceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexProficiencies: t.procedure
    .input(
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexSubraces: t.procedure
    .input(
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRacesIndexTraits: t.procedure
    .input(
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRuleSectionsIndex: t.procedure
    .input(
      type({
        index: type.enumerated(
          'ability-checks',
          'ability-scores-and-modifiers',
          'actions-in-combat',
          'advantage-and-disadvantage',
          'between-adventures',
          'casting-a-spell',
          'cover',
          'damage-and-healing',
          'diseases',
          'fantasy-historical-pantheons',
          'madness',
          'making-an-attack',
          'mounted-combat',
          'movement',
          'movement-and-position',
          'objects',
          'poisons',
          'proficiency-bonus',
          'resting',
          'saving-throws',
          'sentient-magic-items',
          'standard-exchange-rates',
          'the-environment',
          'the-order-of-combat',
          'the-planes-of-existence',
          'time',
          'traps',
          'underwater-combat',
          'using-each-ability',
          'what-is-a-spell',
        ),
      }),
    )
    .output(RuleSectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiRulesIndex: t.procedure
    .input(
      type({
        index:
          "'adventuring' | 'appendix' | 'combat' | 'equipment' | 'spellcasting' | 'using-ability-scores'",
      }),
    )
    .output(RuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSkillsIndex: t.procedure
    .input(
      type({
        index: type.enumerated(
          'acrobatics',
          'animal-handling',
          'arcana',
          'athletics',
          'deception',
          'history',
          'insight',
          'intimidation',
          'investigation',
          'medicine',
          'nature',
          'perception',
          'performance',
          'persuasion',
          'religion',
          'sleight-of-hand',
          'stealth',
          'survival',
        ),
      }),
    )
    .output(SkillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpells: t.procedure
    .input(type({ 'level?': 'number.integer[]', 'school?': 'string[]' }))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSpellsIndex: t.procedure
    .input(type({ index: 'string' }))
    .output(SpellSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndex: t.procedure
    .input(
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    )
    .output(SubclassSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexFeatures: t.procedure
    .input(
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevels: t.procedure
    .input(
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    )
    .output(type(SubclassLevelResourceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevel: t.procedure
    .input(
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
        subclass_level: 'number.integer >= 1 & number.integer <= 20',
      }),
    )
    .output(SubclassLevelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubclassesIndexLevelsSubclassLevelFeatures: t.procedure
    .input(
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
        subclass_level: 'number.integer >= 0 & number.integer <= 20',
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndex: t.procedure
    .input(type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }))
    .output(SubraceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexProficiencies: t.procedure
    .input(type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSubracesIndexTraits: t.procedure
    .input(type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }))
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTraitsIndex: t.procedure
    .input(
      type({
        index: type.enumerated(
          'artificers-lore',
          'brave',
          'breath-weapon',
          'damage-resistance',
          'darkvision',
          'draconic-ancestry',
          'draconic-ancestry-black',
          'draconic-ancestry-blue',
          'draconic-ancestry-brass',
          'draconic-ancestry-bronze',
          'draconic-ancestry-copper',
          'draconic-ancestry-gold',
          'draconic-ancestry-green',
          'draconic-ancestry-red',
          'draconic-ancestry-silver',
          'draconic-ancestry-white',
          'dwarven-combat-training',
          'dwarven-resilience',
          'dwarven-toughness',
          'elf-weapon-training',
          'extra-language',
          'fey-ancestry',
          'gnome-cunning',
          'halfling-nimbleness',
          'hellish-resistance',
          'high-elf-cantrip',
          'infernal-legacy',
          'keen-senses',
          'lucky',
          'menacing',
          'naturally-stealthy',
          'relentless-endurance',
          'savage-attacks',
          'skill-versatility',
          'stonecunning',
          'tinker',
          'tool-proficiency',
          'trance',
        ),
      }),
    )
    .output(TraitSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiWeaponPropertiesIndex: t.procedure
    .input(
      type({
        index:
          "'ammunition' | 'finesse' | 'heavy' | 'light' | 'loading' | 'monk' | 'reach' | 'special' | 'thrown' | 'two-handed' | 'versatile'",
      }),
    )
    .output(WeaponPropertySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEndpoint: t.procedure
    .input(
      type({
        endpoint: type.enumerated(
          'ability-scores',
          'alignments',
          'backgrounds',
          'classes',
          'conditions',
          'damage-types',
          'equipment',
          'equipment-categories',
          'feats',
          'features',
          'languages',
          'magic-items',
          'magic-schools',
          'monsters',
          'proficiencies',
          'races',
          'rule-sections',
          'rules',
          'skills',
          'spells',
          'subclasses',
          'subraces',
          'traits',
          'weapon-properties',
        ),
      }),
    )
    .output(APIReferenceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
