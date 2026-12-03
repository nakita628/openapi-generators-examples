import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  APIReferenceListSchema,
  AbilityScoreSchema,
  AlignmentSchema,
  BackgroundSchema,
  ClassSchema,
  ClassLevelSchema,
  ConditionSchema,
  DamageTypeSchema,
  EquipmentSchema,
  EquipmentCategorySchema,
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
  SubclassSchema,
  SubclassLevelSchema,
  SubclassLevelResourceSchema,
  SubraceSchema,
  TraitSchema,
  WeaponPropertySchema,
  ErrorResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      description:
        "Making a request to the API's base URL returns an object containing available endpoints.",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                'ability-scores': '/api/ability-scores',
                alignments: '/api/alignments',
                backgrounds: '/api/backgrounds',
                classes: '/api/classes',
                conditions: '/api/conditions',
                'damage-types': '/api/damage-types',
                equipment: '/api/equipment',
                'equipment-categories': '/api/equipment-categories',
                feats: '/api/feats',
                features: '/api/features',
                languages: '/api/languages',
                'magic-items': '/api/magic-items',
                'magic-schools': '/api/magic-schools',
                monsters: '/api/monsters',
                proficiencies: '/api/proficiencies',
                races: '/api/races',
                'rule-sections': '/api/rule-sections',
                rules: '/api/rules',
                skills: '/api/skills',
                spells: '/api/spells',
                subclasses: '/api/subclasses',
                subraces: '/api/subraces',
                traits: '/api/traits',
                'weapon-properties': '/api/weapon-properties',
              },
              schema: resolver(toStandardSchemaV1(Type.Record(Type.String(), Type.String()))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all resource URLs.',
      tags: ['Common'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ability-scores/:index',
    describeRoute({
      description:
        "# Ability Score\n\nRepresents one of the six abilities that describes a creature's physical and mental characteristics. The three main rolls of the game - the ability check, the saving throw, and the attack roll - rely on the ability scores. [[SRD p76](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=76)]\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  'Charisma measures your ability to interact effectively with others. It includes such factors as confidence and eloquence, and it can represent a charming or commanding personality.',
                  'A Charisma check might arise when you try to influence or entertain others, when you try to make an impression or tell a convincing lie, or when you are navigating a tricky social situation. The Deception, Intimidation, Performance, and Persuasion skills reflect aptitude in certain kinds of Charisma checks.',
                ],
                full_name: 'Charisma',
                index: 'cha',
                name: 'CHA',
                skills: [
                  { index: 'deception', name: 'Deception', url: '/api/skills/deception' },
                  { index: 'intimidation', name: 'Intimidation', url: '/api/skills/intimidation' },
                  { index: 'performance', name: 'Performance', url: '/api/skills/performance' },
                  { index: 'persuasion', name: 'Persuasion', url: '/api/skills/persuasion' },
                ],
                url: '/api/ability-scores/cha',
              },
              schema: resolver(toStandardSchemaV1(AbilityScoreSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get an ability score by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/alignments/:index',
    describeRoute({
      description:
        '# Alignment\n\nA typical creature in the game world has an alignment, which broadly describes its moral and personal attitudes. Alignment is a combination of two factors: one identifies morality (good, evil, or neutral), and the other describes attitudes toward society and order (lawful, chaotic, or neutral). Thus, nine distinct alignments define the possible combinations.[[SRD p58](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=58)]\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                abbreviation: 'CN',
                desc: 'Chaotic neutral (CN) creatures follow their whims, holding their personal freedom above all else. Many barbarians and rogues, and some bards, are chaotic neutral.',
                index: 'chaotic-neutral',
                name: 'Chaotic Neutral',
                url: '/api/alignments/chaotic-neutral',
              },
              schema: resolver(toStandardSchemaV1(AlignmentSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get an alignment by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/backgrounds/:index',
    describeRoute({
      description:
        "# Background\n\nEvery story has a beginning. Your character's background reveals where you came from, how you became an adventurer, and your place in the world. Choosing a background provides you with important story cues about your character's identity. [[SRD p60](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=60)]\n\n_Note:_ acolyte is the only background included in the SRD.\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                bonds: {
                  choose: 1,
                  from: {
                    option_set_type: 'options_array',
                    options: [
                      {
                        option_type: 'string',
                        string:
                          'I would die to recover an ancient relic of my faith that was lost long ago.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'I will someday get revenge on the corrupt temple hierarchy who branded me a heretic.',
                      },
                      {
                        option_type: 'string',
                        string: 'I owe my life to the priest who took me in when my parents died.',
                      },
                      {
                        option_type: 'string',
                        string: 'Everything I do is for the common people.',
                      },
                      {
                        option_type: 'string',
                        string: 'I will do anything to protect the temple where I served.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'I seek to preserve a sacred text that my enemies consider heretical and seek to destroy.',
                      },
                    ],
                  },
                  type: 'bonds',
                },
                feature: {
                  desc: [
                    'As an acolyte, you command the respect of those who share your faith, and you can perform the religious ceremonies of your deity. You and your adventuring companions can expect to receive free healing and care at a temple, shrine, or other established presence of your faith, though you must provide any material components needed for spells. Those who share your religion will support you (but only you) at a modest lifestyle.',
                    'You might also have ties to a specific temple dedicated to your chosen deity or pantheon, and you have a residence there. This could be the temple where you used to serve, if you remain on good terms with it, or a temple where you have found a new home. While near your temple, you can call upon the priests for assistance, provided the assistance you ask for is not hazardous and you remain in good standing with your temple.',
                  ],
                  name: 'Shelter of the Faithful',
                },
                flaws: {
                  choose: 1,
                  from: {
                    option_set_type: 'options_array',
                    options: [
                      {
                        option_type: 'string',
                        string: 'I judge others harshly, and myself even more severely.',
                      },
                      {
                        option_type: 'string',
                        string:
                          "I put too much trust in those who wield power within my temple's hierarchy.",
                      },
                      {
                        option_type: 'string',
                        string:
                          'My piety sometimes leads me to blindly trust those that profess faith in my god.',
                      },
                      { option_type: 'string', string: 'I am inflexible in my thinking.' },
                      {
                        option_type: 'string',
                        string: 'I am suspicious of strangers and expect the worst of them.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'Once I pick a goal, I become obsessed with it to the detriment of everything else in my life.',
                      },
                    ],
                  },
                  type: 'flaws',
                },
                ideals: {
                  choose: 1,
                  from: {
                    option_set_type: 'options_array',
                    options: [
                      {
                        alignments: [
                          {
                            index: 'lawful-good',
                            name: 'Lawful Good',
                            url: '/api/alignments/lawful-good',
                          },
                          {
                            index: 'lawful-neutral',
                            name: 'Lawful Neutral',
                            url: '/api/alignments/lawful-neutral',
                          },
                          {
                            index: 'lawful-evil',
                            name: 'Lawful Evil',
                            url: '/api/alignments/lawful-evil',
                          },
                        ],
                        desc: 'Tradition. The ancient traditions of worship and sacrifice must be preserved and upheld.',
                        option_type: 'ideal',
                      },
                      {
                        alignments: [
                          {
                            index: 'lawful-good',
                            name: 'Lawful Good',
                            url: '/api/alignments/lawful-good',
                          },
                          {
                            index: 'neutral-good',
                            name: 'Neutral Good',
                            url: '/api/alignments/neutral-good',
                          },
                          {
                            index: 'chaotic-good',
                            name: 'Chaotic Good',
                            url: '/api/alignments/chaotic-good',
                          },
                        ],
                        desc: 'Charity. I always try to help those in need, no matter what the personal cost.',
                        option_type: 'ideal',
                      },
                      {
                        alignments: [
                          {
                            index: 'chaotic-good',
                            name: 'Chaotic Good',
                            url: '/api/alignments/chaotic-good',
                          },
                          {
                            index: 'chaotic-neutral',
                            name: 'Chaotic Neutral',
                            url: '/api/alignments/chaotic-neutral',
                          },
                          {
                            index: 'chaotic-evil',
                            name: 'Chaotic Evil',
                            url: '/api/alignments/chaotic-evil',
                          },
                        ],
                        desc: 'Change. We must help bring about the changes the gods are constantly working in the world.',
                        option_type: 'ideal',
                      },
                      {
                        alignments: [
                          {
                            index: 'lawful-good',
                            name: 'Lawful Good',
                            url: '/api/alignments/lawful-good',
                          },
                          {
                            index: 'lawful-neutral',
                            name: 'Lawful Neutral',
                            url: '/api/alignments/lawful-neutral',
                          },
                          {
                            index: 'lawful-evil',
                            name: 'Lawful Evil',
                            url: '/api/alignments/lawful-evil',
                          },
                        ],
                        desc: "Power. I hope to one day rise to the top of my faith's religious hierarchy.",
                        option_type: 'ideal',
                      },
                      {
                        alignments: [
                          {
                            index: 'lawful-good',
                            name: 'Lawful Good',
                            url: '/api/alignments/lawful-good',
                          },
                          {
                            index: 'lawful-neutral',
                            name: 'Lawful Neutral',
                            url: '/api/alignments/lawful-neutral',
                          },
                          {
                            index: 'lawful-evil',
                            name: 'Lawful Evil',
                            url: '/api/alignments/lawful-evil',
                          },
                        ],
                        desc: 'Faith. I trust that my deity will guide my actions. I have faith that if I work hard, things will go well.',
                        option_type: 'ideal',
                      },
                      {
                        alignments: [
                          {
                            index: 'lawful-good',
                            name: 'Lawful Good',
                            url: '/api/alignments/lawful-good',
                          },
                          {
                            index: 'neutral-good',
                            name: 'Neutral Good',
                            url: '/api/alignments/neutral-good',
                          },
                          {
                            index: 'chaotic-good',
                            name: 'Chaotic Good',
                            url: '/api/alignments/chaotic-good',
                          },
                          {
                            index: 'lawful-neutral',
                            name: 'Lawful Neutral',
                            url: '/api/alignments/lawful-neutral',
                          },
                          { index: 'neutral', name: 'Neutral', url: '/api/alignments/neutral' },
                          {
                            index: 'chaotic-neutral',
                            name: 'Chaotic Neutral',
                            url: '/api/alignments/chaotic-neutral',
                          },
                          {
                            index: 'lawful-evil',
                            name: 'Lawful Evil',
                            url: '/api/alignments/lawful-evil',
                          },
                          {
                            index: 'neutral-evil',
                            name: 'Neutral Evil',
                            url: '/api/alignments/neutral-evil',
                          },
                          {
                            index: 'chaotic-evil',
                            name: 'Chaotic Evil',
                            url: '/api/alignments/chaotic-evil',
                          },
                        ],
                        desc: "Aspiration. I seek to prove myself worthy of my god's favor by matching my actions against his or her teachings.",
                        option_type: 'ideal',
                      },
                    ],
                  },
                  type: 'ideals',
                },
                index: 'acolyte',
                language_options: {
                  choose: 2,
                  from: { option_set_type: 'resource_list', resource_list_url: '/api/languages' },
                  type: 'languages',
                },
                name: 'Acolyte',
                personality_traits: {
                  choose: 2,
                  from: {
                    option_set_type: 'options_array',
                    options: [
                      {
                        option_type: 'string',
                        string:
                          "I idolize a particular hero of my faith, and constantly refer to that person's deeds and example.",
                      },
                      {
                        option_type: 'string',
                        string:
                          'I can find common ground between the fiercest enemies, empathizing with them and always working toward peace.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'I see omens in every event and action. The gods try to speak to us, we just need to listen.',
                      },
                      {
                        option_type: 'string',
                        string: 'Nothing can shake my optimistic attitude.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'I quote (or misquote) sacred texts and proverbs in almost every situation.',
                      },
                      {
                        option_type: 'string',
                        string:
                          'I am tolerant (or intolerant) of other faiths and respect (or condemn) the worship of other gods.',
                      },
                      {
                        option_type: 'string',
                        string:
                          "I've enjoyed fine food, drink, and high society among my temple's elite. Rough living grates on me.",
                      },
                      {
                        option_type: 'string',
                        string:
                          "I've spent so long in the temple that I have little practical experience dealing with people in the outside world.",
                      },
                    ],
                  },
                  type: 'personality_traits',
                },
                starting_equipment: [
                  {
                    equipment: {
                      index: 'clothes-common',
                      name: 'Clothes, common',
                      url: '/api/equipment/clothes-common',
                    },
                    quantity: 1,
                  },
                  {
                    equipment: { index: 'pouch', name: 'Pouch', url: '/api/equipment/pouch' },
                    quantity: 1,
                  },
                ],
                starting_equipment_options: [
                  {
                    choose: 1,
                    from: {
                      equipment_category: {
                        index: 'holy-symbols',
                        name: 'Holy Symbols',
                        url: '/api/equipment-categories/holy-symbols',
                      },
                      option_set_type: 'equipment_category',
                    },
                    type: 'equipment',
                  },
                ],
                starting_proficiencies: [
                  {
                    index: 'skill-insight',
                    name: 'Skill: Insight',
                    url: '/api/proficiencies/skill-insight',
                  },
                  {
                    index: 'skill-religion',
                    name: 'Skill: Religion',
                    url: '/api/proficiencies/skill-religion',
                  },
                ],
                url: '/api/backgrounds/acolyte',
              },
              schema: resolver(toStandardSchemaV1(BackgroundSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a background by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ index: Type.Literal('acolyte', { examples: ['acolyte'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index',
    describeRoute({
      description:
        "# Class\n\nA character class is a fundamental part of the identity and nature of\ncharacters in the Dungeons & Dragons role-playing game. A character's\ncapabilities, strengths, and weaknesses are largely defined by its class.\nA character's class affects a character's available skills and abilities. [[SRD p8-55](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=8)]\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                class_levels: '/api/classes/barbarian/levels',
                hit_die: 12,
                index: 'barbarian',
                multi_classing: {
                  prerequisites: [
                    {
                      ability_score: { index: 'str', name: 'STR', url: '/api/ability-scores/str' },
                      minimum_score: 13,
                    },
                  ],
                  proficiencies: [
                    { index: 'shields', name: 'Shields', url: '/api/proficiencies/shields' },
                    {
                      index: 'simple-weapons',
                      name: 'Simple Weapons',
                      url: '/api/proficiencies/simple-weapons',
                    },
                    {
                      index: 'martial-weapons',
                      name: 'Martial Weapons',
                      url: '/api/proficiencies/martial-weapons',
                    },
                  ],
                  proficiency_choices: [],
                },
                name: 'Barbarian',
                proficiencies: [
                  {
                    index: 'light-armor',
                    name: 'Light Armor',
                    url: '/api/proficiencies/light-armor',
                  },
                  {
                    index: 'medium-armor',
                    name: 'Medium Armor',
                    url: '/api/proficiencies/medium-armor',
                  },
                  { index: 'shields', name: 'Shields', url: '/api/proficiencies/shields' },
                  {
                    index: 'simple-weapons',
                    name: 'Simple Weapons',
                    url: '/api/proficiencies/simple-weapons',
                  },
                  {
                    index: 'martial-weapons',
                    name: 'Martial Weapons',
                    url: '/api/proficiencies/martial-weapons',
                  },
                ],
                proficiency_choices: [
                  {
                    choose: 2,
                    desc: 'Choose two from Animal Handling, Athletics, Intimidation, Nature, Perception, and Survival',
                    from: {
                      option_set_type: 'options_array',
                      options: [
                        {
                          item: {
                            index: 'skill-animal-handling',
                            name: 'Skill: Animal Handling',
                            url: '/api/proficiencies/skill-animal-handling',
                          },
                          option_type: 'reference',
                        },
                        {
                          item: {
                            index: 'skill-athletics',
                            name: 'Skill: Athletics',
                            url: '/api/proficiencies/skill-athletics',
                          },
                          option_type: 'reference',
                        },
                        {
                          item: {
                            index: 'skill-intimidation',
                            name: 'Skill: Intimidation',
                            url: '/api/proficiencies/skill-intimidation',
                          },
                          option_type: 'reference',
                        },
                        {
                          item: {
                            index: 'skill-nature',
                            name: 'Skill: Nature',
                            url: '/api/proficiencies/skill-nature',
                          },
                          option_type: 'reference',
                        },
                        {
                          item: {
                            index: 'skill-perception',
                            name: 'Skill: Perception',
                            url: '/api/proficiencies/skill-perception',
                          },
                          option_type: 'reference',
                        },
                        {
                          item: {
                            index: 'skill-survival',
                            name: 'Skill: Survival',
                            url: '/api/proficiencies/skill-survival',
                          },
                          option_type: 'reference',
                        },
                      ],
                    },
                    type: 'proficiencies',
                  },
                ],
                saving_throws: [
                  { index: 'str', name: 'STR', url: '/api/ability-scores/str' },
                  { index: 'con', name: 'CON', url: '/api/ability-scores/con' },
                ],
                starting_equipment: [
                  {
                    equipment: {
                      index: 'explorers-pack',
                      name: "Explorer's Pack",
                      url: '/api/equipment/explorers-pack',
                    },
                    quantity: 1,
                  },
                  {
                    equipment: { index: 'javelin', name: 'Javelin', url: '/api/equipment/javelin' },
                    quantity: 4,
                  },
                ],
                starting_equipment_options: [
                  {
                    choose: 1,
                    desc: '(a) a greataxe or (b) any martial melee weapon',
                    from: {
                      option_set_type: 'options_array',
                      options: [
                        {
                          count: 1,
                          of: {
                            index: 'greataxe',
                            name: 'Greataxe',
                            url: '/api/equipment/greataxe',
                          },
                          option_type: 'counted_reference',
                        },
                        {
                          choice: {
                            choose: 1,
                            desc: 'any martial melee weapon',
                            from: {
                              equipment_category: {
                                index: 'martial-melee-weapons',
                                name: 'Martial Melee Weapons',
                                url: '/api/equipment-categories/martial-melee-weapons',
                              },
                              option_set_type: 'equipment_category',
                            },
                            type: 'equipment',
                          },
                          option_type: 'choice',
                        },
                      ],
                    },
                    type: 'equipment',
                  },
                  {
                    choose: 1,
                    desc: '(a) two handaxes or (b) any simple weapon',
                    from: {
                      option_set_type: 'options_array',
                      options: [
                        {
                          count: 2,
                          of: { index: 'handaxe', name: 'Handaxe', url: '/api/equipment/handaxe' },
                          option_type: 'counted_reference',
                        },
                        {
                          choice: {
                            choose: 1,
                            desc: 'any simple weapon',
                            from: {
                              equipment_category: {
                                index: 'simple-weapons',
                                name: 'Simple Weapons',
                                url: '/api/equipment-categories/simple-weapons',
                              },
                              option_set_type: 'equipment_category',
                            },
                            type: 'equipment',
                          },
                          option_type: 'choice',
                        },
                      ],
                    },
                    type: 'equipment',
                  },
                ],
                subclasses: [
                  { index: 'berserker', name: 'Berserker', url: '/api/subclasses/berserker' },
                ],
                url: '/api/classes/barbarian',
              },
              schema: resolver(toStandardSchemaV1(ClassSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a class by index.',
      tags: ['Class'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of features for the class.',
        },
      },
      summary: 'Get features available for a class.',
      tags: ['Class Resource Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ClassLevelSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get all level resources for a class.',
      tags: ['Class Levels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    validator('query', toStandardSchemaV1(Type.Object({ subclass: Type.Optional(Type.String()) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ability_score_bonuses: 0,
                class: { index: 'barbarian', name: 'Barbarian', url: '/api/classes/barbarian' },
                class_specific: { brutal_critical_dice: 0, rage_count: 2, rage_damage_bonus: 2 },
                features: [
                  { index: 'rage', name: 'Rage', url: '/api/features/rage' },
                  {
                    index: 'barbarian-unarmored-defense',
                    name: 'Unarmored Defense',
                    url: '/api/features/barbarian-unarmored-defense',
                  },
                ],
                index: 'barbarian-1',
                level: 1,
                prof_bonus: 2,
                url: '/api/classes/barbarian/levels/1',
              },
              schema: resolver(toStandardSchemaV1(ClassLevelSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get level resource for a class and level.',
      tags: ['Class Levels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:class_level/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                results: [
                  {
                    index: 'barbarian-unarmored-defense',
                    name: 'Unarmored Defense',
                    url: '/api/features/barbarian-unarmored-defense',
                  },
                  { index: 'rage', name: 'Rage', url: '/api/features/rage' },
                ],
              },
              schema: resolver(toStandardSchemaV1(APIReferenceListSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get features available to a class at the requested level.',
      tags: ['Class Levels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/levels/:spell_level/spells',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 5,
                results: [
                  {
                    index: 'dominate-monster',
                    name: 'Dominate Monster',
                    url: '/api/spells/dominate-monster',
                  },
                  { index: 'earthquake', name: 'Earthquake', url: '/api/spells/earthquake' },
                  {
                    index: 'incendiary-cloud',
                    name: 'Incendiary Cloud',
                    url: '/api/spells/incendiary-cloud',
                  },
                  {
                    index: 'power-word-stun',
                    name: 'Power Word Stun',
                    url: '/api/spells/power-word-stun',
                  },
                  { index: 'sunburst', name: 'Sunburst', url: '/api/spells/sunburst' },
                ],
              },
              schema: resolver(toStandardSchemaV1(APIReferenceListSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get spells of the requested level available to the class.',
      tags: ['Class Levels'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/multi-classing',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                prerequisites: [
                  {
                    ability_score: { index: 'str', name: 'STR', url: '/api/ability-scores/str' },
                    minimum_score: 13,
                  },
                ],
                proficiencies: [
                  { index: 'shields', name: 'Shields', url: '/api/proficiencies/shields' },
                  {
                    index: 'simple-weapons',
                    name: 'Simple Weapons',
                    url: '/api/proficiencies/simple-weapons',
                  },
                  {
                    index: 'martial-weapons',
                    name: 'Martial Weapons',
                    url: '/api/proficiencies/martial-weapons',
                  },
                ],
                proficiency_choices: [],
              },
              schema: resolver(toStandardSchemaV1(MulticlassingSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get multiclassing resource for a class.',
      tags: ['Class'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/proficiencies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of proficiencies for the class.',
        },
      },
      summary: 'Get proficiencies available for a class.',
      tags: ['Class Resource Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spellcasting',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                info: [
                  {
                    desc: [
                      'You know two cantrips of your choice from the bard spell list. You learn additional bard cantrips of your choice at higher levels, as shown in the Cantrips Known column of the Bard table.',
                    ],
                    name: 'Cantrips',
                  },
                  {
                    desc: [
                      "The Bard table shows how many spell slots you have to cast your spells of 1st level and higher. To cast one of these spells, you must expend a slot of the spell's level or higher. You regain all expended spell slots when you finish a long rest.",
                      'For example, if you know the 1st-level spell cure wounds and have a 1st-level and a 2nd-level spell slot available, you can cast cure wounds using either slot.',
                    ],
                    name: 'Spell Slots',
                  },
                  {
                    desc: [
                      'You know four 1st-level spells of your choice from the bard spell list.',
                      'The Spells Known column of the Bard table shows when you learn more bard spells of your choice.',
                      'Each of these spells must be of a level for which you have spell slots, as shown on the table. For instance, when you reach 3rd level in this class, you can learn one new spell of 1st or 2nd level.',
                      'Additionally, when you gain a level in this class, you can choose one of the bard spells you know and replace it with another spell from the bard spell list, which also must be of a level for which you have spell slots.',
                    ],
                    name: 'Spells Known of 1st Level and Higher',
                  },
                  {
                    desc: [
                      'Charisma is your spellcasting ability for your bard spells. Your magic comes from the heart and soul you pour into the performance of your music or oration. You use your Charisma whenever a spell refers to your spellcasting ability. In addition, you use your Charisma modifier when setting the saving throw DC for a bard spell you cast and when making an attack roll with one.',
                      'Spell save DC = 8 + your proficiency bonus + your Charisma modifier.',
                      'Spell attack modifier = your proficiency bonus + your Charisma modifier.',
                    ],
                    name: 'Spellcasting Ability',
                  },
                  {
                    desc: [
                      'You can cast any bard spell you know as a ritual if that spell has the ritual tag.',
                    ],
                    name: 'Ritual Casting',
                  },
                  {
                    desc: [
                      'You can use a musical instrument (see Equipment) as a spellcasting focus for your bard spells.',
                    ],
                    name: 'Spellcasting Focus',
                  },
                ],
                level: 1,
                spellcasting_ability: { index: 'cha', name: 'CHA', url: '/api/ability-scores/cha' },
              },
              schema: resolver(toStandardSchemaV1(SpellcastingSchema)),
            },
          },
          description: 'OK',
        },
        '404': {
          content: {
            'application/json': {
              example: { error: 'Not found' },
              schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
            },
          },
          description: 'Not found.',
        },
      },
      summary: 'Get spellcasting info for a class.',
      tags: ['Class'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/spells',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 2,
                results: [
                  {
                    index: 'power-word-kill',
                    name: 'Power Word Kill',
                    url: '/api/spells/power-word-kill',
                  },
                  {
                    index: 'true-polymorph',
                    name: 'True Polymorph',
                    url: '/api/spells/true-polymorph',
                  },
                ],
              },
              schema: resolver(toStandardSchemaV1(APIReferenceListSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get spells available for a class.',
      tags: ['Class Resource Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/classes/:index/subclasses',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                count: 1,
                results: [
                  { index: 'berserker', name: 'Berserker', url: '/api/subclasses/berserker' },
                ],
              },
              schema: resolver(toStandardSchemaV1(APIReferenceListSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get subclasses available for a class.',
      tags: ['Class Resource Lists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/conditions/:index',
    describeRoute({
      description:
        '# Condition\n\nA condition alters a creature’s capabilities in a variety of ways and can \narise as a result of a spell, a class feature, a monster’s attack, or other \neffect. Most conditions, such as blinded, are impairments, but a few, such \nas invisible, can be advantageous.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  "- A blinded creature can't see and automatically fails any ability check that requires sight.",
                  "- Attack rolls against the creature have advantage, and the creature's attack rolls have disadvantage.",
                ],
                index: 'blinded',
                name: 'Blinded',
                url: '/api/conditions/blinded',
              },
              schema: resolver(toStandardSchemaV1(ConditionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a condition by index.',
      tags: ['Game Mechanics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/damage-types/:index',
    describeRoute({
      description:
        '# Damage type\n\nDifferent attacks, damaging spells, and other harmful effects deal different \ntypes of damage. Damage types have no rules of their own, but other rules, \nsuch as damage resistance, rely on the types.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  "The corrosive spray of a black dragon's breath and the dissolving enzymes secreted by a black pudding deal acid damage.",
                ],
                index: 'acid',
                name: 'Acid',
                url: '/api/damage-types/acid',
              },
              schema: resolver(toStandardSchemaV1(DamageTypeSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a damage type by index.',
      tags: ['Game Mechanics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment-categories/:index',
    describeRoute({
      description: 'These are the categories that various equipment fall under.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                equipment: [
                  { index: 'galley', name: 'Galley', url: '/api/equipment/galley' },
                  { index: 'keelboat', name: 'Keelboat', url: '/api/equipment/keelboat' },
                  { index: 'longship', name: 'Longship', url: '/api/equipment/longship' },
                  { index: 'rowboat', name: 'Rowboat', url: '/api/equipment/rowboat' },
                  {
                    index: 'sailing-ship',
                    name: 'Sailing ship',
                    url: '/api/equipment/sailing-ship',
                  },
                  { index: 'warship', name: 'Warship', url: '/api/equipment/warship' },
                ],
                index: 'waterborne-vehicles',
                name: 'Waterborne Vehicles',
                url: '/api/equipment-categories/waterborne-vehicles',
              },
              schema: resolver(toStandardSchemaV1(EquipmentCategorySchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get an equipment category by index.',
      tags: ['Equipment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/equipment/:index',
    describeRoute({
      description:
        '# Equipment\n\nOpportunities abound to find treasure, equipment, weapons, armor, and more \nin the dungeons you explore. Normally, you can sell your treasures and \ntrinkets when you return to a town or other settlement, provided that you \ncan find buyers and merchants interested in your loot.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                category_range: 'Simple Melee',
                contents: [],
                cost: { quantity: 1, unit: 'sp' },
                damage: {
                  damage_dice: '1d4',
                  damage_type: {
                    index: 'bludgeoning',
                    name: 'Bludgeoning',
                    url: '/api/damage-types/bludgeoning',
                  },
                },
                desc: [],
                equipment_category: {
                  index: 'weapon',
                  name: 'Weapon',
                  url: '/api/equipment-categories/weapon',
                },
                index: 'club',
                name: 'Club',
                properties: [
                  { index: 'light', name: 'Light', url: '/api/weapon-properties/light' },
                  { index: 'monk', name: 'Monk', url: '/api/weapon-properties/monk' },
                ],
                range: { long: null, normal: 5 },
                special: [],
                url: '/api/equipment/club',
                weapon_category: 'Simple',
                weapon_range: 'Melee',
                weight: 2,
              },
              schema: resolver(toStandardSchemaV1(EquipmentSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get an equipment item by index.',
      tags: ['Equipment'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ index: Type.String({ examples: ['club'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/feats/:index',
    describeRoute({
      description:
        '# Feat \n\nA feat is a boon a character can receive at level up instead of an ability score increase.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  'You’ve developed the Skills necessary to hold your own in close--quarters Grappling. You gain the following benefits:',
                  '- You have advantage on Attack Rolls against a creature you are Grappling.',
                  '- You can use your action to try to pin a creature Grappled by you. To do so, make another grapple check. If you succeed, you and the creature are both Restrained until the grapple ends.',
                ],
                index: 'grappler',
                name: 'Grappler',
                prerequisites: [
                  {
                    ability_score: { index: 'str', name: 'STR', url: '/api/ability-scores/str' },
                    minimum_score: 13,
                  },
                ],
                url: '/api/feats/grappler',
              },
              schema: resolver(toStandardSchemaV1(FeatSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a feat by index.',
      tags: ['Feats'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: Type.Literal('grappler') }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/features/:index',
    describeRoute({
      description:
        '# Feature \n\nWhen you gain a new level in a class, you get its features for that level. \nYou don’t, however, receive the class’s starting Equipment, and a few \nfeatures have additional rules when you’re multiclassing: Channel Divinity, \nExtra Attack, Unarmored Defense, and Spellcasting.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                class: { index: 'fighter', name: 'Fighter', url: '/api/classes/fighter' },
                desc: [
                  'Starting at 2nd level, you can push yourself beyond your normal limits for a moment. On your turn, you can take one additional action on top of your regular action and a possible bonus action.',
                  'Once you use this feature, you must finish a short or long rest before you can use it again. Starting at 17th level, you can use it twice before a rest, but only once on the same turn.',
                ],
                index: 'action-surge-1-use',
                level: 2,
                name: 'Action Surge (1 use)',
                prerequisites: [],
                url: '/api/features/action-surge-1-use',
              },
              schema: resolver(toStandardSchemaV1(FeatureSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a feature by index.',
      tags: ['Features'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/languages/:index',
    describeRoute({
      description:
        '# Language\n\nYour race indicates the languages your character can speak by default, and your background might give you access to one or more additional languages of your choice. [[SRD p59](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=59)]\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: 'Elvish is fluid, with subtle intonations and intricate grammar. Elven literature is rich and varied, and their songs and poems are famous among other races. Many bards learn their language so they can add Elvish ballads to their repertoires.',
                index: 'elvish',
                name: 'Elvish',
                script: 'Elvish',
                type: 'Standard',
                typical_speakers: ['Elves'],
                url: '/api/languages/elvish',
              },
              schema: resolver(toStandardSchemaV1(LanguageSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a language by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-items/:index',
    describeRoute({
      description: 'These are the various magic items you can find in the game.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  'Armor (medium or heavy, but not hide), uncommon',
                  "This suit of armor is reinforced with adamantine, one of the hardest substances in existence. While you're wearing it, any critical hit against you becomes a normal hit.",
                ],
                equipment_category: {
                  index: 'armor',
                  name: 'Armor',
                  url: '/api/equipment-categories/armor',
                },
                index: 'adamantine-armor',
                name: 'Adamantine Armor',
                rarity: { name: 'Uncommon' },
                url: '/api/magic-items/adamantine-armor',
                variant: false,
                variants: [],
              },
              schema: resolver(toStandardSchemaV1(MagicItemSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a magic item by index.',
      tags: ['Equipment'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ index: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/magic-schools/:index',
    describeRoute({
      description:
        '# Magic School\n\nAcademies of magic group spells into eight categories called schools of \nmagic. Scholars, particularly wizards, apply these categories to all spells, \nbelieving that all magic functions in essentially the same way, whether it \nderives from rigorous study or is bestowed by a deity.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: "Conjuration spells involve the transportation of objects and creatures from one location to another. Some spells summon creatures or objects to the caster's side, whereas others allow the caster to teleport to another location. Some conjurations create objects or effects out of nothing.",
                index: 'conjuration',
                name: 'Conjuration',
                url: '/api/magic-schools/conjuration',
              },
              schema: resolver(toStandardSchemaV1(MagicSchoolSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a magic school by index.',
      tags: ['Game Mechanics'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get list of monsters with optional filtering',
      tags: ['Monsters'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/monsters/:index',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                actions: [
                  {
                    actions: [{ action_name: 'Tentacle', count: 3, type: 'melee' }],
                    attacks: [],
                    damage: [],
                    desc: 'The aboleth makes three tentacle attacks.',
                    multiattack_type: 'actions',
                    name: 'Multiattack',
                  },
                  {
                    attack_bonus: 9,
                    attacks: [],
                    damage: [
                      {
                        damage_dice: '2d6+5',
                        damage_type: {
                          index: 'bludgeoning',
                          name: 'Bludgeoning',
                          url: '/api/damage-types/bludgeoning',
                        },
                      },
                      {
                        damage_dice: '1d12',
                        damage_type: { index: 'acid', name: 'Acid', url: '/api/damage-types/acid' },
                      },
                    ],
                    dc: {
                      dc_type: { index: 'con', name: 'CON', url: '/api/ability-scores/con' },
                      dc_value: 14,
                      success_type: 'none',
                    },
                    desc: "Melee Weapon Attack: +9 to hit, reach 10 ft., one target. Hit: 12 (2d6 + 5) bludgeoning damage. If the target is a creature, it must succeed on a DC 14 Constitution saving throw or become diseased. The disease has no effect for 1 minute and can be removed by any magic that cures disease. After 1 minute, the diseased creature's skin becomes translucent and slimy, the creature can't regain hit points unless it is underwater, and the disease can be removed only by heal or another disease-curing spell of 6th level or higher. When the creature is outside a body of water, it takes 6 (1d12) acid damage every 10 minutes unless moisture is applied to the skin before 10 minutes have passed.",
                    name: 'Tentacle',
                  },
                  {
                    attack_bonus: 9,
                    attacks: [],
                    damage: [
                      {
                        damage_dice: '3d6+5',
                        damage_type: {
                          index: 'bludgeoning',
                          name: 'Bludgeoning',
                          url: '/api/damage-types/bludgeoning',
                        },
                      },
                    ],
                    desc: 'Melee Weapon Attack: +9 to hit, reach 10 ft. one target. Hit: 15 (3d6 + 5) bludgeoning damage.',
                    name: 'Tail',
                  },
                  {
                    attacks: [],
                    damage: [],
                    dc: {
                      dc_type: { index: 'wis', name: 'WIS', url: '/api/ability-scores/wis' },
                      dc_value: 14,
                      success_type: 'none',
                    },
                    desc: "The aboleth targets one creature it can see within 30 ft. of it. The target must succeed on a DC 14 Wisdom saving throw or be magically charmed by the aboleth until the aboleth dies or until it is on a different plane of existence from the target. The charmed target is under the aboleth's control and can't take reactions, and the aboleth and the target can communicate telepathically with each other over any distance.\nWhenever the charmed target takes damage, the target can repeat the saving throw. On a success, the effect ends. No more than once every 24 hours, the target can also repeat the saving throw when it is at least 1 mile away from the aboleth.",
                    name: 'Enslave',
                    usage: { times: 3, type: 'per day' },
                  },
                ],
                alignment: 'lawful evil',
                armor_class: [{ type: 'natural', value: 17 }],
                challenge_rating: 10,
                charisma: 18,
                condition_immunities: [],
                constitution: 15,
                damage_immunities: [],
                damage_resistances: [],
                damage_vulnerabilities: [],
                dexterity: 9,
                forms: [],
                hit_dice: '18d10',
                hit_points: 135,
                hit_points_roll: '18d10+36',
                index: 'aboleth',
                intelligence: 18,
                languages: 'Deep Speech, telepathy 120 ft.',
                legendary_actions: [
                  {
                    damage: [],
                    desc: 'The aboleth makes a Wisdom (Perception) check.',
                    name: 'Detect',
                  },
                  { damage: [], desc: 'The aboleth makes one tail attack.', name: 'Tail Swipe' },
                  {
                    attack_bonus: 0,
                    damage: [
                      {
                        damage_dice: '3d6',
                        damage_type: {
                          index: 'psychic',
                          name: 'Psychic',
                          url: '/api/damage-types/psychic',
                        },
                      },
                    ],
                    desc: 'One creature charmed by the aboleth takes 10 (3d6) psychic damage, and the aboleth regains hit points equal to the damage the creature takes.',
                    name: 'Psychic Drain (Costs 2 Actions)',
                  },
                ],
                name: 'Aboleth',
                proficiencies: [
                  {
                    proficiency: {
                      index: 'saving-throw-con',
                      name: 'Saving Throw: CON',
                      url: '/api/proficiencies/saving-throw-con',
                    },
                    value: 6,
                  },
                  {
                    proficiency: {
                      index: 'saving-throw-int',
                      name: 'Saving Throw: INT',
                      url: '/api/proficiencies/saving-throw-int',
                    },
                    value: 8,
                  },
                  {
                    proficiency: {
                      index: 'saving-throw-wis',
                      name: 'Saving Throw: WIS',
                      url: '/api/proficiencies/saving-throw-wis',
                    },
                    value: 6,
                  },
                  {
                    proficiency: {
                      index: 'skill-history',
                      name: 'Skill: History',
                      url: '/api/proficiencies/skill-history',
                    },
                    value: 12,
                  },
                  {
                    proficiency: {
                      index: 'skill-perception',
                      name: 'Skill: Perception',
                      url: '/api/proficiencies/skill-perception',
                    },
                    value: 10,
                  },
                ],
                reactions: [],
                senses: { darkvision: '120 ft.', passive_perception: 20 },
                size: 'Large',
                special_abilities: [
                  {
                    damage: [],
                    desc: 'The aboleth can breathe air and water.',
                    name: 'Amphibious',
                  },
                  {
                    damage: [],
                    dc: {
                      dc_type: { index: 'con', name: 'CON', url: '/api/ability-scores/con' },
                      dc_value: 14,
                      success_type: 'none',
                    },
                    desc: 'While underwater, the aboleth is surrounded by transformative mucus. A creature that touches the aboleth or that hits it with a melee attack while within 5 ft. of it must make a DC 14 Constitution saving throw. On a failure, the creature is diseased for 1d4 hours. The diseased creature can breathe only underwater.',
                    name: 'Mucous Cloud',
                  },
                  {
                    damage: [],
                    desc: "If a creature communicates telepathically with the aboleth, the aboleth learns the creature's greatest desires if the aboleth can see the creature.",
                    name: 'Probing Telepathy',
                  },
                ],
                speed: { swim: '40 ft.', walk: '10 ft.' },
                strength: 21,
                subtype: null,
                type: 'aberration',
                url: '/api/monsters/aboleth',
                wisdom: 15,
                xp: 5900,
              },
              schema: resolver(toStandardSchemaV1(MonsterSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get monster by index.',
      tags: ['Monsters'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ index: Type.String({ examples: ['aboleth'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/proficiencies/:index',
    describeRoute({
      description:
        '# Proficiency \n\nBy virtue of race, class, and background a character is proficient at using certain skills, weapons, and equipment. Characters can also gain additional proficiencies at higher levels or by multiclassing. A characters starting proficiencies are determined during character creation.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                classes: [
                  { index: 'barbarian', name: 'Barbarian', url: '/api/classes/barbarian' },
                  { index: 'cleric', name: 'Cleric', url: '/api/classes/cleric' },
                  { index: 'druid', name: 'Druid', url: '/api/classes/druid' },
                  { index: 'ranger', name: 'Ranger', url: '/api/classes/ranger' },
                ],
                index: 'medium-armor',
                name: 'Medium Armor',
                races: [],
                reference: {
                  index: 'medium-armor',
                  name: 'Medium Armor',
                  url: '/api/equipment-categories/medium-armor',
                },
                type: 'Armor',
                url: '/api/proficiencies/medium-armor',
              },
              schema: resolver(toStandardSchemaV1(ProficiencySchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a proficiency by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ index: Type.String({ examples: ['medium-armor'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index',
    describeRoute({
      description:
        'Each race grants your character ability and skill bonuses as well as racial traits.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ability_bonuses: [
                  {
                    ability_score: { index: 'dex', name: 'DEX', url: '/api/ability-scores/dex' },
                    bonus: 2,
                  },
                ],
                age: 'Although elves reach physical maturity at about the same age as humans, the elven understanding of adulthood goes beyond physical growth to encompass worldly experience. An elf typically claims adulthood and an adult name around the age of 100 and can live to be 750 years old.',
                alignment:
                  "Elves love freedom, variety, and self-expression, so they lean strongly toward the gentler aspects of chaos. They value and protect others' freedom as well as their own, and they are more often good than not. The drow are an exception; their exile has made them vicious and dangerous. Drow are more often evil than not.",
                index: 'elf',
                language_desc:
                  'You can speak, read, and write Common and Elvish. Elvish is fluid, with subtle intonations and intricate grammar. Elven literature is rich and varied, and their songs and poems are famous among other races. Many bards learn their language so they can add Elvish ballads to their repertoires.',
                languages: [
                  { index: 'common', name: 'Common', url: '/api/languages/common' },
                  { index: 'elvish', name: 'Elvish', url: '/api/languages/elvish' },
                ],
                name: 'Elf',
                size: 'Medium',
                size_description:
                  'Elves range from under 5 to over 6 feet tall and have slender builds. Your size is Medium.',
                speed: 30,
                starting_proficiencies: [
                  {
                    index: 'skill-perception',
                    name: 'Skill: Perception',
                    url: '/api/proficiencies/skill-perception',
                  },
                ],
                subraces: [{ index: 'high-elf', name: 'High Elf', url: '/api/subraces/high-elf' }],
                traits: [
                  { index: 'darkvision', name: 'Darkvision', url: '/api/traits/darkvision' },
                  { index: 'fey-ancestry', name: 'Fey Ancestry', url: '/api/traits/fey-ancestry' },
                  { index: 'trance', name: 'Trance', url: '/api/traits/trance' },
                ],
                url: '/api/races/elf',
              },
              schema: resolver(toStandardSchemaV1(RaceSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a race by index.',
      tags: ['Races'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/proficiencies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of proficiencies for the race.',
        },
      },
      summary: 'Get proficiencies available for a race.',
      tags: ['Races'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/subraces',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of subraces for the race.',
        },
      },
      summary: 'Get subraces available for a race.',
      tags: ['Races'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/races/:index/traits',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of traits for the race.',
        },
      },
      summary: 'Get traits available for a race.',
      tags: ['Races'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rule-sections/:index',
    describeRoute({
      description:
        'Rule sections represent a sub-heading and text that can be found underneath a rule heading in the SRD.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: "## Time\n\nIn situations where keeping track of the passage of time is important, the GM determines the time a task requires. The GM might use a different time scale depending on the context of the situation at hand. In a dungeon environment, the adventurers' movement happens on a scale of **minutes**. It takes them about a minute to creep down a long hallway, another minute to check for traps on the door at the end of the hall, and a good ten minutes to search the chamber beyond for anything interesting or valuable.\n\nIn a city or wilderness, a scale of **hours** is often more appropriate. Adventurers eager to reach the lonely tower at the heart of the forest hurry across those fifteen miles in just under four hours' time.\n\nFor long journeys, a scale of **days** works best.\n\nFollowing the road from Baldur's Gate to Waterdeep, the adventurers spend four uneventful days before a goblin ambush interrupts their journey.\n\nIn combat and other fast-paced situations, the game relies on **rounds**, a 6-second span of time.\n",
                index: 'time',
                name: 'Time',
                url: '/api/rule-sections/time',
              },
              schema: resolver(toStandardSchemaV1(RuleSectionSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a rule section by index.',
      tags: ['Rules'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rules/:index',
    describeRoute({
      description:
        '# Rule \n\nRules are pages in the SRD that document the mechanics of Dungeons and Dragons. \nRules have descriptions which is the text directly underneath the rule heading \nin the SRD. Rules also have subsections for each heading underneath the rule in the SRD.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: "# Using Ability Scores\n\nSix abilities provide a quick description of every creature's physical and mental characteristics:\n- **Strength**, measuring physical power\n- **Dexterity**, measuring agility\n- **Constitution**, measuring endurance\n- **Intelligence**, measuring reasoning and memory\n- **Wisdom**, measuring perception and insight\n- **Charisma**, measuring force of personality\n\nIs a character muscle-bound and insightful? Brilliant and charming? Nimble and hardy? Ability scores define these qualities-a creature's assets as well as weaknesses.\n\nThe three main rolls of the game-the ability check, the saving throw, and the attack roll-rely on the six ability scores. The book's introduction describes the basic rule behind these rolls: roll a d20, add an ability modifier derived from one of the six ability scores, and compare the total to a target number.\n\n**Ability Scores and Modifiers** Each of a creature's abilities has a score, a number that defines the magnitude of that ability. An ability score is not just a measure of innate capabilities, but also encompasses a creature's training and competence in activities related to that ability.\n\nA score of 10 or 11 is the normal human average, but adventurers and many monsters are a cut above average in most abilities. A score of 18 is the highest that a person usually reaches. Adventurers can have scores as high as 20, and monsters and divine beings can have scores as high as 30.\n\nEach ability also has a modifier, derived from the score and ranging from -5 (for an ability score of 1) to +10 (for a score of 30). The Ability Scores and Modifiers table notes the ability modifiers for the range of possible ability scores, from 1 to 30.\n",
                index: 'using-ability-scores',
                name: 'Using Ability Scores',
                subsections: [
                  {
                    index: 'ability-scores-and-modifiers',
                    name: 'Ability Scores and Modifiers',
                    url: '/api/rule-sections/ability-scores-and-modifiers',
                  },
                  {
                    index: 'advantage-and-disadvantage',
                    name: 'Advantage and Disadvantage',
                    url: '/api/rule-sections/advantage-and-disadvantage',
                  },
                  {
                    index: 'proficiency-bonus',
                    name: 'Proficiency Bonus',
                    url: '/api/rule-sections/proficiency-bonus',
                  },
                  {
                    index: 'ability-checks',
                    name: 'Ability Checks',
                    url: '/api/rule-sections/ability-checks',
                  },
                  {
                    index: 'using-each-ability',
                    name: 'Using Each Ability',
                    url: '/api/rule-sections/using-each-ability',
                  },
                  {
                    index: 'saving-throws',
                    name: 'Saving Throws',
                    url: '/api/rule-sections/saving-throws',
                  },
                ],
                url: '/api/rules/using-ability-scores',
              },
              schema: resolver(toStandardSchemaV1(RuleSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a rule by index.',
      tags: ['Rules'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/skills/:index',
    describeRoute({
      description:
        "# Skill\n\nEach ability covers a broad range of capabilities, including skills that a character or a monster can be proficient in. A skill represents a specific aspect of an ability score, and an individual's proficiency in a skill demonstrates a focus on that aspect. [[SRD p77](https://media.wizards.com/2016/downloads/DND/SRD-OGL_V5.1.pdf#page=77)]\n",
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ability_score: { index: 'dex', name: 'DEX', url: '/api/ability-scores/dex' },
                desc: [
                  "Your Dexterity (Acrobatics) check covers your attempt to stay on your feet in a tricky situation, such as when you're trying to run across a sheet of ice, balance on a tightrope, or stay upright on a rocking ship's deck. The GM might also call for a Dexterity (Acrobatics) check to see if you can perform acrobatic stunts, including dives, rolls, somersaults, and flips.",
                ],
                index: 'acrobatics',
                name: 'Acrobatics',
                url: '/api/skills/acrobatics',
              },
              schema: resolver(toStandardSchemaV1(SkillSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a skill by index.',
      tags: ['Character Data'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get list of spells with optional filtering.',
      tags: ['Spells'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/spells/:index',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                attack_type: 'ranged',
                casting_time: '1 action',
                classes: [{ index: 'cleric', name: 'Cleric', url: '/api/classes/cleric' }],
                components: ['V', 'S'],
                concentration: false,
                damage: {
                  damage_at_character_level: { '1': '1d8', '5': '2d8', '11': '3d8', '17': '4d8' },
                  damage_type: {
                    index: 'radiant',
                    name: 'Radiant',
                    url: '/api/damage-types/radiant',
                  },
                },
                dc: {
                  dc_success: 'none',
                  dc_type: { index: 'dex', name: 'DEX', url: '/api/ability-scores/dex' },
                },
                desc: [
                  'Flame-like radiance descends on a creature that you can see within range. The target must succeed on a dexterity saving throw or take 1d8 radiant damage. The target gains no benefit from cover for this saving throw.',
                  "The spell's damage increases by 1d8 when you reach 5th level (2d8), 11th level (3d8), and 17th level (4d8).",
                ],
                duration: 'Instantaneous',
                higher_level: [],
                index: 'sacred-flame',
                level: 0,
                name: 'Sacred Flame',
                range: '60 feet',
                ritual: false,
                school: {
                  index: 'evocation',
                  name: 'Evocation',
                  url: '/api/magic-schools/evocation',
                },
                subclasses: [{ index: 'lore', name: 'Lore', url: '/api/subclasses/lore' }],
                url: '/api/spells/sacred-flame',
              },
              schema: resolver(toStandardSchemaV1(SpellSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a spell by index.',
      tags: ['Spells'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ index: Type.String({ examples: ['sacred-flame'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index',
    describeRoute({
      description: 'Subclasses reflect the different paths a class may take as levels are gained.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                class: { index: 'warlock', name: 'Warlock', url: '/api/classes/warlock' },
                desc: [
                  "You have made a pact with a fiend from the lower planes of existence, a being whose aims are evil, even if you strive against those aims. Such beings desire the corruption or destruction of all things, ultimately including you. Fiends powerful enough to forge a pact include demon lords such as Demogorgon, Orcus, Fraz'Urb-luu, and Baphomet; archdevils such as Asmodeus, Dispater, Mephistopheles, and Belial; pit fiends and balors that are especially mighty; and ultroloths and other lords of the yugoloths.",
                ],
                index: 'fiend',
                name: 'Fiend',
                spells: [
                  {
                    prerequisites: [
                      {
                        index: 'warlock-1',
                        name: 'Warlock 1',
                        type: 'level',
                        url: '/api/classes/warlock/levels/1',
                      },
                    ],
                    spell: {
                      index: 'burning-hands',
                      name: 'Burning Hands',
                      url: '/api/spells/burning-hands',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-1',
                        name: 'Warlock 1',
                        type: 'level',
                        url: '/api/classes/warlock/levels/1',
                      },
                    ],
                    spell: { index: 'command', name: 'Command', url: '/api/spells/command' },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-3',
                        name: 'Warlock 3',
                        type: 'level',
                        url: '/api/classes/warlock/levels/3',
                      },
                    ],
                    spell: {
                      index: 'blindness-deafness',
                      name: 'Blindness/Deafness',
                      url: '/api/spells/blindness-deafness',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-3',
                        name: 'Warlock 3',
                        type: 'level',
                        url: '/api/classes/warlock/levels/3',
                      },
                    ],
                    spell: {
                      index: 'scorching-ray',
                      name: 'Scorching Ray',
                      url: '/api/spells/scorching-ray',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-5',
                        name: 'Warlock 5',
                        type: 'level',
                        url: '/api/classes/warlock/levels/5',
                      },
                    ],
                    spell: { index: 'fireball', name: 'Fireball', url: '/api/spells/fireball' },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-5',
                        name: 'Warlock 5',
                        type: 'level',
                        url: '/api/classes/warlock/levels/5',
                      },
                    ],
                    spell: {
                      index: 'stinking-cloud',
                      name: 'Stinking Cloud',
                      url: '/api/spells/stinking-cloud',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-7',
                        name: 'Warlock 7',
                        type: 'level',
                        url: '/api/classes/warlock/levels/7',
                      },
                    ],
                    spell: {
                      index: 'fire-shield',
                      name: 'Fire Shield',
                      url: '/api/spells/fire-shield',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-7',
                        name: 'Warlock 7',
                        type: 'level',
                        url: '/api/classes/warlock/levels/7',
                      },
                    ],
                    spell: {
                      index: 'wall-of-fire',
                      name: 'Wall of Fire',
                      url: '/api/spells/wall-of-fire',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-9',
                        name: 'Warlock 9',
                        type: 'level',
                        url: '/api/classes/warlock/levels/9',
                      },
                    ],
                    spell: {
                      index: 'flame-strike',
                      name: 'Flame Strike',
                      url: '/api/spells/flame-strike',
                    },
                  },
                  {
                    prerequisites: [
                      {
                        index: 'warlock-9',
                        name: 'Warlock 9',
                        type: 'level',
                        url: '/api/classes/warlock/levels/9',
                      },
                    ],
                    spell: { index: 'hallow', name: 'Hallow', url: '/api/spells/hallow' },
                  },
                ],
                subclass_flavor: 'Otherworldly Patron',
                subclass_levels: '/api/subclasses/fiend/levels',
                url: '/api/subclasses/fiend',
              },
              schema: resolver(toStandardSchemaV1(SubclassSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a subclass by index.',
      tags: ['Subclasses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of features for the subclass.',
        },
      },
      summary: 'Get features available for a subclass.',
      tags: ['Subclasses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubclassLevelResourceSchema))),
            },
          },
          description: 'List of level resource for the subclass.',
        },
      },
      summary: 'Get all level resources for a subclass.',
      tags: ['Subclasses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                class: { index: 'paladin', name: 'Paladin', url: '/api/classes/paladin' },
                features: [
                  {
                    index: 'channel-divinity',
                    name: 'Channel Divinity',
                    url: '/api/features/channel-divinity',
                  },
                ],
                index: 'devotion-3',
                level: 3,
                subclass: { index: 'devotion', name: 'Devotion', url: '/api/subclasses/devotion' },
                url: '/api/subclasses/devotion/levels/3',
              },
              schema: resolver(toStandardSchemaV1(SubclassLevelSchema)),
            },
          },
          description: 'Level resource for the subclass and level.',
        },
      },
      summary: 'Get level resources for a subclass and level.',
      tags: ['Subclasses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subclasses/:index/levels/:subclass_level/features',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of features for the subclass and level.',
        },
      },
      summary: 'Get features of the requested spell level available to the class.',
      tags: ['Subclasses'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index',
    describeRoute({
      description: 'Subraces reflect the different varieties of a certain parent race.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                ability_bonuses: [
                  {
                    ability_score: { index: 'wis', name: 'WIS', url: '/api/ability-scores/wis' },
                    bonus: 1,
                  },
                ],
                desc: 'As a hill dwarf, you have keen senses, deep intuition, and remarkable resilience.',
                index: 'hill-dwarf',
                languages: [],
                name: 'Hill Dwarf',
                race: { index: 'dwarf', name: 'Dwarf', url: '/api/races/dwarf' },
                racial_traits: [
                  {
                    index: 'dwarven-toughness',
                    name: 'Dwarven Toughness',
                    url: '/api/traits/dwarven-toughness',
                  },
                ],
                starting_proficiencies: [],
                url: '/api/subraces/hill-dwarf',
              },
              schema: resolver(toStandardSchemaV1(SubraceSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a subrace by index.',
      tags: ['Subraces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/proficiencies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of proficiences for the subrace.',
        },
      },
      summary: 'Get proficiences available for a subrace.',
      tags: ['Subraces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/subraces/:index/traits',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'List of traits for the subrace.',
        },
      },
      summary: 'Get traits available for a subrace.',
      tags: ['Subraces'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/traits/:index',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  'Elves do not need to sleep. Instead, they meditate deeply, remaining semiconscious, for 4 hours a day. (The Common word for such meditation is "trance.") While meditating, you can dream after a fashion; such dreams are actually mental exercises that have become reflexive through years of practice. After resting this way, you gain the same benefit that a human does from 8 hours of sleep.',
                ],
                index: 'trance',
                name: 'Trance',
                proficiencies: [],
                races: [{ index: 'elf', name: 'Elf', url: '/api/races/elf' }],
                subraces: [],
                url: '/api/traits/trance',
              },
              schema: resolver(toStandardSchemaV1(TraitSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a trait by index.',
      tags: ['Traits'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/weapon-properties/:index',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                desc: [
                  'You can use a weapon that has the ammunition property to make a ranged attack only if you have ammunition to fire from the weapon. Each time you attack with the weapon, you expend one piece of ammunition. Drawing the ammunition from a quiver, case, or other container is part of the attack (you need a free hand to load a one-handed weapon).',
                  'At the end of the battle, you can recover half your expended ammunition by taking a minute to search the battlefield. If you use a weapon that has the ammunition property to make a melee attack, you treat the weapon as an improvised weapon (see "Improvised Weapons" later in the section). A sling must be loaded to deal any damage when used in this way.',
                ],
                index: 'ammunition',
                name: 'Ammunition',
                url: '/api/weapon-properties/ammunition',
              },
              schema: resolver(toStandardSchemaV1(WeaponPropertySchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get a weapon property by index.',
      tags: ['Equipment'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/:endpoint',
    describeRoute({
      description:
        'Currently only the [`/spells`](#get-/api/spells) and [`/monsters`](#get-/api/monsters) endpoints support filtering with query parameters. Use of these query parameters is documented under the respective [Spells](#tag--Spells) and [Monsters](#tag--Monsters) sections.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(APIReferenceListSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get list of all available resources for an endpoint.',
      tags: ['Common'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
