import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MessageSchema,
  DialogActionSchema,
  IntentSchema,
  ActiveContextsListSchema,
  StringMapSchema,
  NonEmptyStringSchema,
  RuntimeHintsSchema,
  StringSchema,
} from '../components'

export const botsHandler = new Hono()
  .get(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    sValidator(
      'param',
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    sValidator(
      'param',
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'responsecontenttype?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'messages?': type(type(MessageSchema).array())
          .and(type('unknown[] <= 10'))
          .describe(
            'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
          ),
        sessionState: type({
          'dialogAction?': type(DialogActionSchema).and(
            type('unknown').describe(
              'The next step that Amazon Lex V2 should take in the conversation with a user.',
            ),
          ),
          'intent?': type(IntentSchema).and(
            type('unknown').describe('The active intent that Amazon Lex V2 is processing.'),
          ),
          'activeContexts?': type(ActiveContextsListSchema).and(
            type('unknown').describe(
              'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
            ),
          ),
          'sessionAttributes?': type(StringMapSchema).and(
            type('unknown').describe(
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
            ),
          ),
          'originatingRequestId?': type(NonEmptyStringSchema).and(
            type('unknown').describe('A unique identifier for a specific request.'),
          ),
          'runtimeHints?': type(RuntimeHintsSchema).and(
            type('unknown').describe(
              'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
            ),
          ),
        }).describe("The state of the user's session with Amazon Lex V2."),
        'requestAttributes?': type({ '[string]': StringSchema }).describe(
          "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    sValidator(
      'param',
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text',
    sValidator(
      'param',
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        text: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe('The text that the user entered. Amazon Lex V2 interprets this text.'),
        'sessionState?': type({
          'dialogAction?': type(DialogActionSchema).and(
            type('unknown').describe(
              'The next step that Amazon Lex V2 should take in the conversation with a user.',
            ),
          ),
          'intent?': type(IntentSchema).and(
            type('unknown').describe('The active intent that Amazon Lex V2 is processing.'),
          ),
          'activeContexts?': type(ActiveContextsListSchema).and(
            type('unknown').describe(
              'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
            ),
          ),
          'sessionAttributes?': type(StringMapSchema).and(
            type('unknown').describe(
              'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
            ),
          ),
          'originatingRequestId?': type(NonEmptyStringSchema).and(
            type('unknown').describe('A unique identifier for a specific request.'),
          ),
          'runtimeHints?': type(RuntimeHintsSchema).and(
            type('unknown').describe(
              'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
            ),
          ),
        }).describe("The state of the user's session with Amazon Lex V2."),
        'requestAttributes?': type({ '[string]': StringSchema }).describe(
          "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance#Content-Type',
    sValidator(
      'param',
      type({
        botId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
        botAliasId: 'string',
        localeId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        sessionId: type('string')
          .and(/[0-9a-zA-Z._:-]+/)
          .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-lex-session-state?': 'string',
        'x-amz-lex-request-attributes?': 'string',
        'content-type': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'response-content-type?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'json',
      type({
        'inputStream?': type('string').describe(
          'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
