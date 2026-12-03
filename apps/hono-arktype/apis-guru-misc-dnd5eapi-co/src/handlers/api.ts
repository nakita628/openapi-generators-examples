import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ability-scores/:index',
    sValidator('param', type({ index: "'cha' | 'con' | 'dex' | 'int' | 'str' | 'wis'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    sValidator(
      'param',
      type({
        index:
          "'chaotic-neutral' | 'chaotic-evil' | 'chaotic-good' | 'lawful-neutral' | 'lawful-evil' | 'lawful-good' | 'neutral' | 'neutral-evil' | 'neutral-good'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/backgrounds/:index', sValidator('param', type({ index: "'acolyte'" })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/classes/:index',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    sValidator('query', type({ 'subclass?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        class_level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        class_level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 0 & number <= 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
        spell_level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          })
          .to('number >= 1 & number <= 9'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    sValidator(
      'param',
      type({
        index:
          "'barbarian' | 'bard' | 'cleric' | 'druid' | 'fighter' | 'monk' | 'paladin' | 'ranger' | 'rogue' | 'sorcerer' | 'warlock' | 'wizard'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    sValidator(
      'param',
      type({
        index:
          "'blinded' | 'charmed' | 'deafened' | 'exhaustion' | 'frightened' | 'grappled' | 'incapacitated' | 'invisible' | 'paralyzed' | 'petrified' | 'poisoned' | 'prone' | 'restrained' | 'stunned' | 'unconscious'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    sValidator(
      'param',
      type({
        index:
          "'acid' | 'bludgeoning' | 'cold' | 'fire' | 'force' | 'lightning' | 'necrotic' | 'piercing' | 'poison' | 'psychic' | 'radiant' | 'slashing' | 'thunder'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    sValidator('param', type({ index: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/equipment/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/feats/:index', sValidator('param', type({ index: "'grappler'" })), (c) => { throw new Error('Not implemented') })
  .get('/api/features/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/languages/:index',
    sValidator(
      'param',
      type({
        index:
          "'abyssal' | 'celestial' | 'common' | 'deep-speech' | 'draconic' | 'dwarvish' | 'elvish' | 'giant' | 'gnomish' | 'goblin' | 'halfling' | 'infernal' | 'orc' | 'primordial' | 'sylvan' | 'undercommon'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/magic-items/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/magic-schools/:index',
    sValidator(
      'param',
      type({
        index:
          "'abjuration' | 'conjuration' | 'divination' | 'enchantment' | 'evocation' | 'illusion' | 'necromancy' | 'transmutation'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    sValidator(
      'query',
      type({
        'challenge_rating?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/monsters/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get('/api/proficiencies/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/races/:index',
    sValidator(
      'param',
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    sValidator(
      'param',
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    sValidator(
      'param',
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    sValidator(
      'param',
      type({
        index:
          "'dragonborn' | 'dwarf' | 'elf' | 'gnome' | 'half-elf' | 'half-orc' | 'halfling' | 'human' | 'tiefling'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    sValidator(
      'param',
      type({
        index:
          "'adventuring' | 'appendix' | 'combat' | 'equipment' | 'spellcasting' | 'using-ability-scores'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    sValidator(
      'query',
      type({
        'level?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'school?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/spells/:index', sValidator('param', type({ index: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/subclasses/:index',
    sValidator(
      'param',
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    sValidator(
      'param',
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    sValidator(
      'param',
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    sValidator(
      'param',
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
        subclass_level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    sValidator(
      'param',
      type({
        index:
          "'berserker' | 'champion' | 'devotion' | 'draconic' | 'evocation' | 'fiend' | 'hunter' | 'land' | 'life' | 'lore' | 'open-hand' | 'thief'",
        subclass_level: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 20'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    sValidator(
      'param',
      type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    sValidator(
      'param',
      type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    sValidator(
      'param',
      type({ index: "'high-elf' | 'hill-dwarf' | 'lightfoot-halfling' | 'rock-gnome'" }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    sValidator(
      'param',
      type({
        index:
          "'ammunition' | 'finesse' | 'heavy' | 'light' | 'loading' | 'monk' | 'reach' | 'special' | 'thrown' | 'two-handed' | 'versatile'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    sValidator(
      'param',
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
