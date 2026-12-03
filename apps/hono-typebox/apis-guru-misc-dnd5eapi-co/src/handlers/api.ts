import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/ability-scores/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('cha'),
            Type.Literal('con'),
            Type.Literal('dex'),
            Type.Literal('int'),
            Type.Literal('str'),
            Type.Literal('wis'),
          ],
          { examples: ['cha'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('chaotic-neutral'),
            Type.Literal('chaotic-evil'),
            Type.Literal('chaotic-good'),
            Type.Literal('lawful-neutral'),
            Type.Literal('lawful-evil'),
            Type.Literal('lawful-good'),
            Type.Literal('neutral'),
            Type.Literal('neutral-evil'),
            Type.Literal('neutral-good'),
          ],
          { examples: ['chaotic-neutral'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/backgrounds/:index',
    tbValidator(
      'param',
      Type.Object({ index: Type.Literal('acolyte', { examples: ['acolyte'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    tbValidator('query', Type.Object({ subclass: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
        class_level: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
        class_level: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
        spell_level: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 9,
            () => 'must be <= 9',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('barbarian'),
            Type.Literal('bard'),
            Type.Literal('cleric'),
            Type.Literal('druid'),
            Type.Literal('fighter'),
            Type.Literal('monk'),
            Type.Literal('paladin'),
            Type.Literal('ranger'),
            Type.Literal('rogue'),
            Type.Literal('sorcerer'),
            Type.Literal('warlock'),
            Type.Literal('wizard'),
          ],
          { examples: ['paladin'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('blinded'),
            Type.Literal('charmed'),
            Type.Literal('deafened'),
            Type.Literal('exhaustion'),
            Type.Literal('frightened'),
            Type.Literal('grappled'),
            Type.Literal('incapacitated'),
            Type.Literal('invisible'),
            Type.Literal('paralyzed'),
            Type.Literal('petrified'),
            Type.Literal('poisoned'),
            Type.Literal('prone'),
            Type.Literal('restrained'),
            Type.Literal('stunned'),
            Type.Literal('unconscious'),
          ],
          { examples: ['blinded'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('acid'),
            Type.Literal('bludgeoning'),
            Type.Literal('cold'),
            Type.Literal('fire'),
            Type.Literal('force'),
            Type.Literal('lightning'),
            Type.Literal('necrotic'),
            Type.Literal('piercing'),
            Type.Literal('poison'),
            Type.Literal('psychic'),
            Type.Literal('radiant'),
            Type.Literal('slashing'),
            Type.Literal('thunder'),
          ],
          { examples: ['acid'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    tbValidator('param', Type.Object({ index: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment/:index',
    tbValidator('param', Type.Object({ index: Type.String({ examples: ['club'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feats/:index',
    tbValidator('param', Type.Object({ index: Type.Literal('grappler') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/features/:index',
    tbValidator('param', Type.Object({ index: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/languages/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('abyssal'),
            Type.Literal('celestial'),
            Type.Literal('common'),
            Type.Literal('deep-speech'),
            Type.Literal('draconic'),
            Type.Literal('dwarvish'),
            Type.Literal('elvish'),
            Type.Literal('giant'),
            Type.Literal('gnomish'),
            Type.Literal('goblin'),
            Type.Literal('halfling'),
            Type.Literal('infernal'),
            Type.Literal('orc'),
            Type.Literal('primordial'),
            Type.Literal('sylvan'),
            Type.Literal('undercommon'),
          ],
          { examples: ['abyssal'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-items/:index',
    tbValidator('param', Type.Object({ index: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-schools/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('abjuration'),
            Type.Literal('conjuration'),
            Type.Literal('divination'),
            Type.Literal('enchantment'),
            Type.Literal('evocation'),
            Type.Literal('illusion'),
            Type.Literal('necromancy'),
            Type.Literal('transmutation'),
          ],
          { examples: ['abjuration'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    tbValidator(
      'query',
      Type.Object({
        challenge_rating: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters/:index',
    tbValidator('param', Type.Object({ index: Type.String({ examples: ['aboleth'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proficiencies/:index',
    tbValidator('param', Type.Object({ index: Type.String({ examples: ['medium-armor'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('dragonborn'),
            Type.Literal('dwarf'),
            Type.Literal('elf'),
            Type.Literal('gnome'),
            Type.Literal('half-elf'),
            Type.Literal('half-orc'),
            Type.Literal('halfling'),
            Type.Literal('human'),
            Type.Literal('tiefling'),
          ],
          { examples: ['elf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('dragonborn'),
            Type.Literal('dwarf'),
            Type.Literal('elf'),
            Type.Literal('gnome'),
            Type.Literal('half-elf'),
            Type.Literal('half-orc'),
            Type.Literal('halfling'),
            Type.Literal('human'),
            Type.Literal('tiefling'),
          ],
          { examples: ['elf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('dragonborn'),
            Type.Literal('dwarf'),
            Type.Literal('elf'),
            Type.Literal('gnome'),
            Type.Literal('half-elf'),
            Type.Literal('half-orc'),
            Type.Literal('halfling'),
            Type.Literal('human'),
            Type.Literal('tiefling'),
          ],
          { examples: ['elf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('dragonborn'),
            Type.Literal('dwarf'),
            Type.Literal('elf'),
            Type.Literal('gnome'),
            Type.Literal('half-elf'),
            Type.Literal('half-orc'),
            Type.Literal('halfling'),
            Type.Literal('human'),
            Type.Literal('tiefling'),
          ],
          { examples: ['elf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('ability-checks'),
            Type.Literal('ability-scores-and-modifiers'),
            Type.Literal('actions-in-combat'),
            Type.Literal('advantage-and-disadvantage'),
            Type.Literal('between-adventures'),
            Type.Literal('casting-a-spell'),
            Type.Literal('cover'),
            Type.Literal('damage-and-healing'),
            Type.Literal('diseases'),
            Type.Literal('fantasy-historical-pantheons'),
            Type.Literal('madness'),
            Type.Literal('making-an-attack'),
            Type.Literal('mounted-combat'),
            Type.Literal('movement'),
            Type.Literal('movement-and-position'),
            Type.Literal('objects'),
            Type.Literal('poisons'),
            Type.Literal('proficiency-bonus'),
            Type.Literal('resting'),
            Type.Literal('saving-throws'),
            Type.Literal('sentient-magic-items'),
            Type.Literal('standard-exchange-rates'),
            Type.Literal('the-environment'),
            Type.Literal('the-order-of-combat'),
            Type.Literal('the-planes-of-existence'),
            Type.Literal('time'),
            Type.Literal('traps'),
            Type.Literal('underwater-combat'),
            Type.Literal('using-each-ability'),
            Type.Literal('what-is-a-spell'),
          ],
          { examples: ['traps'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('adventuring'),
            Type.Literal('appendix'),
            Type.Literal('combat'),
            Type.Literal('equipment'),
            Type.Literal('spellcasting'),
            Type.Literal('using-ability-scores'),
          ],
          { examples: ['adventuring'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('acrobatics'),
            Type.Literal('animal-handling'),
            Type.Literal('arcana'),
            Type.Literal('athletics'),
            Type.Literal('deception'),
            Type.Literal('history'),
            Type.Literal('insight'),
            Type.Literal('intimidation'),
            Type.Literal('investigation'),
            Type.Literal('medicine'),
            Type.Literal('nature'),
            Type.Literal('perception'),
            Type.Literal('performance'),
            Type.Literal('persuasion'),
            Type.Literal('religion'),
            Type.Literal('sleight-of-hand'),
            Type.Literal('stealth'),
            Type.Literal('survival'),
          ],
          { examples: ['nature'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    tbValidator(
      'query',
      Type.Object({
        level: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        school: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells/:index',
    tbValidator('param', Type.Object({ index: Type.String({ examples: ['sacred-flame'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('berserker'),
            Type.Literal('champion'),
            Type.Literal('devotion'),
            Type.Literal('draconic'),
            Type.Literal('evocation'),
            Type.Literal('fiend'),
            Type.Literal('hunter'),
            Type.Literal('land'),
            Type.Literal('life'),
            Type.Literal('lore'),
            Type.Literal('open-hand'),
            Type.Literal('thief'),
          ],
          { examples: ['fiend'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('berserker'),
            Type.Literal('champion'),
            Type.Literal('devotion'),
            Type.Literal('draconic'),
            Type.Literal('evocation'),
            Type.Literal('fiend'),
            Type.Literal('hunter'),
            Type.Literal('land'),
            Type.Literal('life'),
            Type.Literal('lore'),
            Type.Literal('open-hand'),
            Type.Literal('thief'),
          ],
          { examples: ['fiend'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('berserker'),
            Type.Literal('champion'),
            Type.Literal('devotion'),
            Type.Literal('draconic'),
            Type.Literal('evocation'),
            Type.Literal('fiend'),
            Type.Literal('hunter'),
            Type.Literal('land'),
            Type.Literal('life'),
            Type.Literal('lore'),
            Type.Literal('open-hand'),
            Type.Literal('thief'),
          ],
          { examples: ['fiend'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('berserker'),
            Type.Literal('champion'),
            Type.Literal('devotion'),
            Type.Literal('draconic'),
            Type.Literal('evocation'),
            Type.Literal('fiend'),
            Type.Literal('hunter'),
            Type.Literal('land'),
            Type.Literal('life'),
            Type.Literal('lore'),
            Type.Literal('open-hand'),
            Type.Literal('thief'),
          ],
          { examples: ['fiend'] },
        ),
        subclass_level: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('berserker'),
            Type.Literal('champion'),
            Type.Literal('devotion'),
            Type.Literal('draconic'),
            Type.Literal('evocation'),
            Type.Literal('fiend'),
            Type.Literal('hunter'),
            Type.Literal('land'),
            Type.Literal('life'),
            Type.Literal('lore'),
            Type.Literal('open-hand'),
            Type.Literal('thief'),
          ],
          { examples: ['fiend'] },
        ),
        subclass_level: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
            (value) => Number(value) <= 20,
            () => 'must be <= 20',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('high-elf'),
            Type.Literal('hill-dwarf'),
            Type.Literal('lightfoot-halfling'),
            Type.Literal('rock-gnome'),
          ],
          { examples: ['hill-dwarf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('high-elf'),
            Type.Literal('hill-dwarf'),
            Type.Literal('lightfoot-halfling'),
            Type.Literal('rock-gnome'),
          ],
          { examples: ['hill-dwarf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('high-elf'),
            Type.Literal('hill-dwarf'),
            Type.Literal('lightfoot-halfling'),
            Type.Literal('rock-gnome'),
          ],
          { examples: ['hill-dwarf'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('artificers-lore'),
            Type.Literal('brave'),
            Type.Literal('breath-weapon'),
            Type.Literal('damage-resistance'),
            Type.Literal('darkvision'),
            Type.Literal('draconic-ancestry'),
            Type.Literal('draconic-ancestry-black'),
            Type.Literal('draconic-ancestry-blue'),
            Type.Literal('draconic-ancestry-brass'),
            Type.Literal('draconic-ancestry-bronze'),
            Type.Literal('draconic-ancestry-copper'),
            Type.Literal('draconic-ancestry-gold'),
            Type.Literal('draconic-ancestry-green'),
            Type.Literal('draconic-ancestry-red'),
            Type.Literal('draconic-ancestry-silver'),
            Type.Literal('draconic-ancestry-white'),
            Type.Literal('dwarven-combat-training'),
            Type.Literal('dwarven-resilience'),
            Type.Literal('dwarven-toughness'),
            Type.Literal('elf-weapon-training'),
            Type.Literal('extra-language'),
            Type.Literal('fey-ancestry'),
            Type.Literal('gnome-cunning'),
            Type.Literal('halfling-nimbleness'),
            Type.Literal('hellish-resistance'),
            Type.Literal('high-elf-cantrip'),
            Type.Literal('infernal-legacy'),
            Type.Literal('keen-senses'),
            Type.Literal('lucky'),
            Type.Literal('menacing'),
            Type.Literal('naturally-stealthy'),
            Type.Literal('relentless-endurance'),
            Type.Literal('savage-attacks'),
            Type.Literal('skill-versatility'),
            Type.Literal('stonecunning'),
            Type.Literal('tinker'),
            Type.Literal('tool-proficiency'),
            Type.Literal('trance'),
          ],
          { examples: ['trance'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    tbValidator(
      'param',
      Type.Object({
        index: Type.Union(
          [
            Type.Literal('ammunition'),
            Type.Literal('finesse'),
            Type.Literal('heavy'),
            Type.Literal('light'),
            Type.Literal('loading'),
            Type.Literal('monk'),
            Type.Literal('reach'),
            Type.Literal('special'),
            Type.Literal('thrown'),
            Type.Literal('two-handed'),
            Type.Literal('versatile'),
          ],
          { examples: ['ammunition'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    tbValidator(
      'param',
      Type.Object({
        endpoint: Type.Union(
          [
            Type.Literal('ability-scores'),
            Type.Literal('alignments'),
            Type.Literal('backgrounds'),
            Type.Literal('classes'),
            Type.Literal('conditions'),
            Type.Literal('damage-types'),
            Type.Literal('equipment'),
            Type.Literal('equipment-categories'),
            Type.Literal('feats'),
            Type.Literal('features'),
            Type.Literal('languages'),
            Type.Literal('magic-items'),
            Type.Literal('magic-schools'),
            Type.Literal('monsters'),
            Type.Literal('proficiencies'),
            Type.Literal('races'),
            Type.Literal('rule-sections'),
            Type.Literal('rules'),
            Type.Literal('skills'),
            Type.Literal('spells'),
            Type.Literal('subclasses'),
            Type.Literal('subraces'),
            Type.Literal('traits'),
            Type.Literal('weapon-properties'),
          ],
          { examples: ['ability-scores'] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
