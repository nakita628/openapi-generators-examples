import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botAliasId: Type.String(),
        localeId: Type.String({ minLength: 1 }),
        sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botAliasId: Type.String(),
        localeId: Type.String({ minLength: 1 }),
        sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        responsecontenttype: Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        messages: Type.Optional(
          Type.Array(MessageSchema, {
            maxItems: 10,
            description:
              'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
          }),
        ),
        sessionState: Type.Object(
          {
            dialogAction: Type.Optional(
              Type.Intersect([
                DialogActionSchema,
                Type.Any({
                  description:
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                }),
              ]),
            ),
            intent: Type.Optional(
              Type.Intersect([
                IntentSchema,
                Type.Any({ description: 'The active intent that Amazon Lex V2 is processing.' }),
              ]),
            ),
            activeContexts: Type.Optional(
              Type.Intersect([
                ActiveContextsListSchema,
                Type.Any({
                  description:
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                }),
              ]),
            ),
            sessionAttributes: Type.Optional(
              Type.Intersect([
                StringMapSchema,
                Type.Any({
                  description:
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                }),
              ]),
            ),
            originatingRequestId: Type.Optional(
              Type.Intersect([
                NonEmptyStringSchema,
                Type.Any({ description: 'A unique identifier for a specific request.' }),
              ]),
            ),
            runtimeHints: Type.Optional(
              Type.Intersect([
                RuntimeHintsSchema,
                Type.Any({
                  description:
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                }),
              ]),
            ),
          },
          { description: "The state of the user's session with Amazon Lex V2." },
        ),
        requestAttributes: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botAliasId: Type.String(),
        localeId: Type.String({ minLength: 1 }),
        sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botAliasId: Type.String(),
        localeId: Type.String({ minLength: 1 }),
        sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        text: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The text that the user entered. Amazon Lex V2 interprets this text.',
        }),
        sessionState: Type.Optional(
          Type.Object(
            {
              dialogAction: Type.Optional(
                Type.Intersect([
                  DialogActionSchema,
                  Type.Any({
                    description:
                      'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  }),
                ]),
              ),
              intent: Type.Optional(
                Type.Intersect([
                  IntentSchema,
                  Type.Any({ description: 'The active intent that Amazon Lex V2 is processing.' }),
                ]),
              ),
              activeContexts: Type.Optional(
                Type.Intersect([
                  ActiveContextsListSchema,
                  Type.Any({
                    description:
                      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  }),
                ]),
              ),
              sessionAttributes: Type.Optional(
                Type.Intersect([
                  StringMapSchema,
                  Type.Any({
                    description:
                      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  }),
                ]),
              ),
              originatingRequestId: Type.Optional(
                Type.Intersect([
                  NonEmptyStringSchema,
                  Type.Any({ description: 'A unique identifier for a specific request.' }),
                ]),
              ),
              runtimeHints: Type.Optional(
                Type.Intersect([
                  RuntimeHintsSchema,
                  Type.Any({
                    description:
                      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  }),
                ]),
              ),
            },
            { description: "The state of the user's session with Amazon Lex V2." },
          ),
        ),
        requestAttributes: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance#Content-Type',
    tbValidator(
      'param',
      Type.Object({
        botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
        botAliasId: Type.String(),
        localeId: Type.String({ minLength: 1 }),
        sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
        'x-amz-lex-session-state': Type.Optional(Type.String()),
        'x-amz-lex-request-attributes': Type.Optional(Type.String()),
        'content-type': Type.String({ minLength: 1 }),
        'response-content-type': Type.Optional(Type.String({ minLength: 1 })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inputStream: Type.Optional(
          Type.String({
            description:
              'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
