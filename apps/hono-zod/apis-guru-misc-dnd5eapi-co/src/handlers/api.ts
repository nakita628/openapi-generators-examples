import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ability-scores/:index',
    sValidator(
      'param',
      z.object({
        index: z.enum(['cha', 'con', 'dex', 'int', 'str', 'wis']).meta({ examples: ['cha'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ])
          .meta({ examples: ['chaotic-neutral'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/backgrounds/:index',
    sValidator('param', z.object({ index: z.literal('acolyte').meta({ examples: ['acolyte'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    sValidator('query', z.object({ subclass: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
        class_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(20),
          )
          .meta({ examples: [3] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
        class_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(0).max(20),
          )
          .meta({ examples: [3] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
        spell_level: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number().min(1).max(9),
          )
          .meta({ examples: [4] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['paladin'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['blinded'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['acid'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    sValidator('param', z.object({ index: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment/:index',
    sValidator('param', z.object({ index: z.string().meta({ examples: ['club'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feats/:index',
    sValidator('param', z.object({ index: z.literal('grappler') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/features/:index', sValidator('param', z.object({ index: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/languages/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['abyssal'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/magic-items/:index', sValidator('param', z.object({ index: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/magic-schools/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ])
          .meta({ examples: ['abjuration'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    sValidator(
      'query',
      z.object({
        challenge_rating: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' &&
                  /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                    ? Number(val)
                    : val,
                z.number(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters/:index',
    sValidator('param', z.object({ index: z.string().meta({ examples: ['aboleth'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proficiencies/:index',
    sValidator('param', z.object({ index: z.string().meta({ examples: ['medium-armor'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ])
          .meta({ examples: ['elf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['traps'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ])
          .meta({ examples: ['adventuring'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['nature'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    sValidator(
      'query',
      z.object({
        level: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        school: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells/:index',
    sValidator('param', z.object({ index: z.string().meta({ examples: ['sacred-flame'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['fiend'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['fiend'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['fiend'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['fiend'] }),
        subclass_level: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['fiend'] }),
        subclass_level: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    sValidator(
      'param',
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    sValidator(
      'param',
      z.object({
        index: z
          .enum(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome'])
          .meta({ examples: ['hill-dwarf'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['trance'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    sValidator(
      'param',
      z.object({
        index: z
          .enum([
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
          ])
          .meta({ examples: ['ammunition'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    sValidator(
      'param',
      z.object({
        endpoint: z
          .enum([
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
          ])
          .meta({ examples: ['ability-scores'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
