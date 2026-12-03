import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ChapterSchemaSchema, VerseSchemaSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/chapters',
    describeRoute({
      description: 'Get a list of all the 18 Chapters of the Bhagavad Gita.<br/>',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "chapters": [\n    {\n      "chapter_number": 1, \n      "name": "u\'अर्जुनविषादयोग\'", \n      "name_english": "u\'Arjuna Dilemma\'", \n      "name_transliterated": "u\'Arjun Viṣhād Yog\'", \n      "name_transliterated_simple": "u\'Arjuna Visada Yoga\'", \n      "verses_count": 47\n    }, \n    {\n      "chapter_number": 2, \n      "name": "u\'सांख्ययोग\'", \n      "name_english": "u\'Transcendental Knowledge\'", \n      "name_transliterated": "u\'Sānkhya Yog\'", \n      "name_transliterated_simple": "u\'Sankhya Yoga\'", \n      "verses_count": 72\n    }\n  ]\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ChapterSchemaSchema)),
            },
          },
          description: 'Success: Everything worked as expected.',
        },
        '400': {
          description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
        },
        '401': { description: 'Unauthorized: Invalid access_token used.' },
        '402': { description: 'Request Failed.' },
        '500': { description: 'Server Error: Something went wrong on our end.' },
      },
      summary: 'Get all the 18 Chapters of the Bhagavad Gita.',
      tags: ['chapter'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number',
    describeRoute({
      description: 'Get information about a specific chapter from the Bhagavad Gita.<br/>',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "chapter_number": 1, \n  "name": "u\'अर्जुनविषादयोग\'", \n  "name_english": "u\'Arjuna Dilemma\'", \n  "name_transliterated": "u\'Arjun Viṣhād Yog\'", \n  "name_transliterated_simple": "u\'Arjuna Visada Yoga\'", \n  "verses_count": 47\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(ChapterSchemaSchema)),
            },
          },
          description: 'Success: Everything worked as expected.',
        },
        '400': {
          description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
        },
        '401': { description: 'Unauthorized: Invalid access_token used.' },
        '402': { description: 'Request Failed.' },
        '404': {
          description: 'Not Found: The chapter number you are looking for could not be found.',
        },
        '500': { description: 'Server Error: Something went wrong on our end.' },
      },
      summary: 'Get a specific chapter from the Bhagavad Gita.',
      tags: ['chapter'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses',
    describeRoute({
      description: 'Get a list of all Verses from a particular Chapter.<br/>',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "verses": [\n    {\n      "chapter_number": 1,\n      "meaning": "Dhritarashtra said: O Sanjay, after gathering on the holy field of Kurukshetra, and desiring to fight, what did my sons and the sons of Pandu do?",\n      "text": "धृतराष्ट्र उवाच | धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः | मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय |||1||",\n      "transliteration": "dhṛitarāśhtra uvācha dharma-kṣhetre kuru-kṣhetre samavetā yuyutsavaḥ māmakāḥ pāṇḍavāśhchaiva kimakurvata sañjaya",\n      "verse_number": 1,\n      "word_meanings": "dhṛitarāśhtraḥ uvācha—Dhritarashtra said; dharma-kṣhetre—the land of dharma; kuru-kṣhetre—at Kurukshetra; samavetāḥ—having gathered; yuyutsavaḥ—desiring to fight; māmakāḥ—my sons; pāṇḍavāḥ—the sons of Pandu; cha—and; eva—certainly; kim—what; akurvata—did they do; sañjaya—Sanjay"\n    },\n    {\n      "chapter_number": 1,\n      "meaning": "Sanjay said: On observing the Pandava army standing in military formation, King Duryodhan approached his teacher Dronacharya, and said the following words.",\n      "text": "सञ्जय उवाच | दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा | आचार्यमुपसङ्गम्य राजा वचनमब्रवीत् | ||2||",\n      "transliteration": "sañjaya uvācha dṛiṣhṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanastadā āchāryamupasaṅgamya rājā vachanamabravīt",\n      "verse_number": 2,\n      "word_meanings": "sanjayaḥ uvācha—Sanjay said; dṛiṣhṭvā—on observing; tu—but; pāṇḍava-anīkam—the Pandava army; vyūḍham—standing in a military formation; duryodhanaḥ—King Duryodhan; tadā—then; āchāryam—teacher; upasaṅgamya—approached; rājā—the king; vachanam—words; abravīt—spoke"\n    }\n  ]\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VerseSchemaSchema)),
            },
          },
          description: 'Success: Everything worked as expected.',
        },
        '400': {
          description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
        },
        '401': { description: 'Unauthorized: Invalid access_token used.' },
        '402': { description: 'Request Failed.' },
        '404': {
          description: 'Not Found: The chapter number you are looking for could not be found.',
        },
        '500': { description: 'Server Error: Something went wrong on our end.' },
      },
      summary: 'Get all the Verses from a Chapter.',
      tags: ['verse'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/chapters/:chapter_number/verses/:verse_number',
    describeRoute({
      description: 'Get a specific verse from a specific chapter.<br/>',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "chapter_number": 1,\n  "meaning": "Dhritarashtra said: O Sanjay, after gathering on the holy field of Kurukshetra, and desiring to fight, what did my sons and the sons of Pandu do?",\n  "text": "धृतराष्ट्र उवाच | धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः | मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय |||1||",\n  "transliteration": "dhṛitarāśhtra uvācha dharma-kṣhetre kuru-kṣhetre samavetā yuyutsavaḥ māmakāḥ pāṇḍavāśhchaiva kimakurvata sañjaya",\n  "verse_number": 1,\n  "word_meanings": "dhṛitarāśhtraḥ uvācha—Dhritarashtra said; dharma-kṣhetre—the land of dharma; kuru-kṣhetre—at Kurukshetra; samavetāḥ—having gathered; yuyutsavaḥ—desiring to fight; māmakāḥ—my sons; pāṇḍavāḥ—the sons of Pandu; cha—and; eva—certainly; kim—what; akurvata—did they do; sañjaya—Sanjay"\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VerseSchemaSchema)),
            },
          },
          description: 'Success: Everything worked as expected.',
        },
        '400': {
          description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
        },
        '401': { description: 'Unauthorized: Invalid access_token used.' },
        '402': { description: 'Request Failed.' },
        '404': {
          description:
            'Not Found: The chapter/verse number you are looking for could not be found.',
        },
        '500': { description: 'Server Error: Something went wrong on our end.' },
      },
      summary: 'Get a particular verse from a chapter.',
      tags: ['verse'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          chapter_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          verse_number: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2, 3])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/verses',
    describeRoute({
      description: 'Get a list of all Verses.<br/>',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value:
                    '{\n  "verses": [\n    {\n      "chapter_number": 1,\n      "meaning": "Dhritarashtra said: O Sanjay, after gathering on the holy field of Kurukshetra, and desiring to fight, what did my sons and the sons of Pandu do?",\n      "text": "धृतराष्ट्र उवाच | धर्मक्षेत्रे कुरुक्षेत्रे समवेता युयुत्सवः | मामकाः पाण्डवाश्चैव किमकुर्वत सञ्जय |||1||",\n      "transliteration": "dhṛitarāśhtra uvācha dharma-kṣhetre kuru-kṣhetre samavetā yuyutsavaḥ māmakāḥ pāṇḍavāśhchaiva kimakurvata sañjaya",\n      "verse_number": 1,\n      "word_meanings": "dhṛitarāśhtraḥ uvācha—Dhritarashtra said; dharma-kṣhetre—the land of dharma; kuru-kṣhetre—at Kurukshetra; samavetāḥ—having gathered; yuyutsavaḥ—desiring to fight; māmakāḥ—my sons; pāṇḍavāḥ—the sons of Pandu; cha—and; eva—certainly; kim—what; akurvata—did they do; sañjaya—Sanjay"\n    },\n    {\n      "chapter_number": 1,\n      "meaning": "Sanjay said: On observing the Pandava army standing in military formation, King Duryodhan approached his teacher Dronacharya, and said the following words.",\n      "text": "सञ्जय उवाच | दृष्ट्वा तु पाण्डवानीकं व्यूढं दुर्योधनस्तदा | आचार्यमुपसङ्गम्य राजा वचनमब्रवीत् | ||2||",\n      "transliteration": "sañjaya uvācha dṛiṣhṭvā tu pāṇḍavānīkaṁ vyūḍhaṁ duryodhanastadā āchāryamupasaṅgamya rājā vachanamabravīt",\n      "verse_number": 2,\n      "word_meanings": "sanjayaḥ uvācha—Sanjay said; dṛiṣhṭvā—on observing; tu—but; pāṇḍava-anīkam—the Pandava army; vyūḍham—standing in a military formation; duryodhanaḥ—King Duryodhan; tadā—then; āchāryam—teacher; upasaṅgamya—approached; rājā—the king; vachanam—words; abravīt—spoke"\n    }\n  ]\n}',
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(VerseSchemaSchema)),
            },
          },
          description: 'Success: Everything worked as expected.',
        },
        '400': {
          description: 'Bad Request: The request was unacceptable due to wrong parameter(s).',
        },
        '401': { description: 'Unauthorized: Inavlid access_token used.' },
        '402': { description: 'Request Failed.' },
        '500': { description: 'Server Error: Something went wrong on our end.' },
      },
      summary: 'Get all the Verses.',
      tags: ['verse'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String,
          language: Schema.optionalKey(Schema.Literal('hi')),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
