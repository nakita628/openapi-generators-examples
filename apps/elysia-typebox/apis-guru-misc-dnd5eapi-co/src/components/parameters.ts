import { t } from 'elysia'

export const AbilityScoreIndexParamsSchema = t.UnionEnum(
  ['cha', 'con', 'dex', 'int', 'str', 'wis'],
  { example: 'cha', default: undefined },
)

export const AlignmentIndexParamsSchema = t.UnionEnum(
  [
    'chaotic-neutral',
    'chaotic-evil',
    'chaotic-good',
    'lawful-neutral',
    'lawful-evil',
    'lawful-good',
    'neutral',
    'neutral-evil',
    'neutral-good',
  ],
  { example: 'chaotic-neutral', default: undefined },
)

export const BackgroundIndexParamsSchema = t.Literal('acolyte', { example: 'acolyte' })

export const BaseEndpointIndexParamsSchema = t.UnionEnum(
  [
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
  ],
  { example: 'ability-scores', default: undefined },
)

export const ChallengeRatingFilterParamsSchema = t.Array(t.Number())

export const ClassIndexParamsSchema = t.UnionEnum(
  [
    'barbarian',
    'bard',
    'cleric',
    'druid',
    'fighter',
    'monk',
    'paladin',
    'ranger',
    'rogue',
    'sorcerer',
    'warlock',
    'wizard',
  ],
  { example: 'paladin', default: undefined },
)

export const ClassLevelParamsSchema = t.Number({ minimum: 0, maximum: 20, example: 3 })

export const ConditionIndexParamsSchema = t.UnionEnum(
  [
    'blinded',
    'charmed',
    'deafened',
    'exhaustion',
    'frightened',
    'grappled',
    'incapacitated',
    'invisible',
    'paralyzed',
    'petrified',
    'poisoned',
    'prone',
    'restrained',
    'stunned',
    'unconscious',
  ],
  { example: 'blinded', default: undefined },
)

export const DamageTypeIndexParamsSchema = t.UnionEnum(
  [
    'acid',
    'bludgeoning',
    'cold',
    'fire',
    'force',
    'lightning',
    'necrotic',
    'piercing',
    'poison',
    'psychic',
    'radiant',
    'slashing',
    'thunder',
  ],
  { example: 'acid', default: undefined },
)

export const EquipmentIndexParamsSchema = t.String({ example: 'club' })

export const FeatureIndexParamsSchema = t.String()

export const LanguageIndexParamsSchema = t.UnionEnum(
  [
    'abyssal',
    'celestial',
    'common',
    'deep-speech',
    'draconic',
    'dwarvish',
    'elvish',
    'giant',
    'gnomish',
    'goblin',
    'halfling',
    'infernal',
    'orc',
    'primordial',
    'sylvan',
    'undercommon',
  ],
  { example: 'abyssal', default: undefined },
)

export const LevelFilterParamsSchema = t.Array(t.Integer({ maximum: 9007199254740991 }))

export const LevelsSubclassFilterParamsSchema = t.String()

export const MagicSchoolIndexParamsSchema = t.UnionEnum(
  [
    'abjuration',
    'conjuration',
    'divination',
    'enchantment',
    'evocation',
    'illusion',
    'necromancy',
    'transmutation',
  ],
  { example: 'abjuration', default: undefined },
)

export const MonsterIndexParamsSchema = t.String({ example: 'aboleth' })

export const ProficiencyIndexParamsSchema = t.String({ example: 'medium-armor' })

export const RaceIndexParamsSchema = t.UnionEnum(
  ['dragonborn', 'dwarf', 'elf', 'gnome', 'half-elf', 'half-orc', 'halfling', 'human', 'tiefling'],
  { example: 'elf', default: undefined },
)

export const RuleIndexParamsSchema = t.UnionEnum(
  ['adventuring', 'appendix', 'combat', 'equipment', 'spellcasting', 'using-ability-scores'],
  { example: 'adventuring', default: undefined },
)

export const RuleSectionIndexParamsSchema = t.UnionEnum(
  [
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
  ],
  { example: 'traps', default: undefined },
)

export const SchoolFilterParamsSchema = t.Array(t.String())

export const SkillIndexParamsSchema = t.UnionEnum(
  [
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
  ],
  { example: 'nature', default: undefined },
)

export const SpellIndexParamsSchema = t.String({ example: 'sacred-flame' })

export const SpellLevelParamsSchema = t.Number({ minimum: 1, maximum: 9, example: 4 })

export const SubclassIndexParamsSchema = t.UnionEnum(
  [
    'berserker',
    'champion',
    'devotion',
    'draconic',
    'evocation',
    'fiend',
    'hunter',
    'land',
    'life',
    'lore',
    'open-hand',
    'thief',
  ],
  { example: 'fiend', default: undefined },
)

export const SubraceIndexParamsSchema = t.UnionEnum(
  ['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'],
  { example: 'hill-dwarf', default: undefined },
)

export const TraitIndexParamsSchema = t.UnionEnum(
  [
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
  ],
  { example: 'trance', default: undefined },
)

export const WeaponPropertyIndexParamsSchema = t.UnionEnum(
  [
    'ammunition',
    'finesse',
    'heavy',
    'light',
    'loading',
    'monk',
    'reach',
    'special',
    'thrown',
    'two-handed',
    'versatile',
  ],
  { example: 'ammunition', default: undefined },
)
