import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ability-scores/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist(['cha', 'con', 'dex', 'int', 'str', 'wis']),
          v.metadata({ examples: ['cha'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ]),
          v.metadata({ examples: ['chaotic-neutral'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/backgrounds/:index',
    sValidator(
      'param',
      v.object({ index: v.pipe(v.literal('acolyte'), v.metadata({ examples: ['acolyte'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ subclass: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        class_level: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(20),
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        class_level: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 0, maximum: 20 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(0),
            v.maxValue(20),
          ),
          v.metadata({ examples: [3] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
        spell_level: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', minimum: 1, maximum: 9 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(1),
            v.maxValue(9),
          ),
          v.metadata({ examples: [4] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['paladin'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['blinded'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['acid'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    sValidator('param', v.object({ index: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment/:index',
    sValidator(
      'param',
      v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['club'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feats/:index',
    sValidator('param', v.object({ index: v.literal('grappler') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/features/:index', sValidator('param', v.object({ index: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/languages/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['abyssal'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/magic-items/:index', sValidator('param', v.object({ index: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/magic-schools/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ]),
          v.metadata({ examples: ['abjuration'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    sValidator(
      'query',
      v.partial(
        v.object({
          challenge_rating: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                v.metadata({ type: 'number' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.finite(),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters/:index',
    sValidator(
      'param',
      v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['aboleth'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proficiencies/:index',
    sValidator(
      'param',
      v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['medium-armor'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]),
          v.metadata({ examples: ['elf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['traps'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ]),
          v.metadata({ examples: ['adventuring'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['nature'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    sValidator(
      'query',
      v.partial(
        v.object({
          level: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
          school: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells/:index',
    sValidator(
      'param',
      v.object({ index: v.pipe(v.string(), v.metadata({ examples: ['sacred-flame'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
        subclass_level: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['fiend'] }),
        ),
        subclass_level: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(20),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist(['high-elf', 'hill-dwarf', 'lightfoot-halfling', 'rock-gnome']),
          v.metadata({ examples: ['hill-dwarf'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['trance'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    sValidator(
      'param',
      v.object({
        index: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['ammunition'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    sValidator(
      'param',
      v.object({
        endpoint: v.pipe(
          v.picklist([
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
          ]),
          v.metadata({ examples: ['ability-scores'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
