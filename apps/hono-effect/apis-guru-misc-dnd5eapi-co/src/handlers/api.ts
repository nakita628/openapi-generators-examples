import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ability-scores/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals(['cha', 'con', 'dex', 'int', 'str', 'wis']).annotate({
            jsonSchemaExamples: ['cha'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'chaotic-neutral',
            'chaotic-evil',
            'chaotic-good',
            'lawful-neutral',
            'lawful-evil',
            'lawful-good',
            'neutral',
            'neutral-evil',
            'neutral-good',
          ]).annotate({ jsonSchemaExamples: ['chaotic-neutral'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/backgrounds/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literal('acolyte').annotate({ jsonSchemaExamples: ['acolyte'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ subclass: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          class_level: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
            .annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          class_level: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(20))
            .annotate({ jsonSchemaExamples: [3] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
          spell_level: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(9))
            .annotate({ jsonSchemaExamples: [4] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['paladin'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['blinded'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['acid'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['club'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feats/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.Literal('grappler') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/features/:index',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/languages/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['abyssal'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-items/:index',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ index: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-schools/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'abjuration',
            'conjuration',
            'divination',
            'enchantment',
            'evocation',
            'illusion',
            'necromancy',
            'transmutation',
          ]).annotate({ jsonSchemaExamples: ['abjuration'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          challenge_rating: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(
                    Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  ),
                ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['aboleth'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proficiencies/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['medium-armor'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'dragonborn',
            'dwarf',
            'elf',
            'gnome',
            'half-elf',
            'half-orc',
            'halfling',
            'human',
            'tiefling',
          ]).annotate({ jsonSchemaExamples: ['elf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['traps'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'adventuring',
            'appendix',
            'combat',
            'equipment',
            'spellcasting',
            'using-ability-scores',
          ]).annotate({ jsonSchemaExamples: ['adventuring'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['nature'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          level: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt()),
                ),
              ),
            ),
          ),
          school: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ index: Schema.String.annotate({ jsonSchemaExamples: ['sacred-flame'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
          subclass_level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(20),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['fiend'] }),
          subclass_level: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(20),
            ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
            'high-elf',
            'hill-dwarf',
            'lightfoot-halfling',
            'rock-gnome',
          ]).annotate({ jsonSchemaExamples: ['hill-dwarf'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['trance'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          index: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['ammunition'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          endpoint: Schema.Literals([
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
          ]).annotate({ jsonSchemaExamples: ['ability-scores'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
