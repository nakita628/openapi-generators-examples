import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    sValidator(
      'param',
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
          responsecontenttype: v.pipe(v.string(), v.minCodePoints(1)),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        messages: v.optional(
          v.pipe(
            v.pipe(v.array(MessageSchema), v.maxLength(10)),
            v.description(
              'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
            ),
          ),
        ),
        sessionState: v.pipe(
          v.partial(
            v.object({
              dialogAction: v.intersect([
                DialogActionSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'The next step that Amazon Lex V2 should take in the conversation with a user.',
                  ),
                ),
              ]),
              intent: v.intersect([
                IntentSchema,
                v.pipe(
                  v.any(),
                  v.description('The active intent that Amazon Lex V2 is processing.'),
                ),
              ]),
              activeContexts: v.intersect([
                ActiveContextsListSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                  ),
                ),
              ]),
              sessionAttributes: v.intersect([
                StringMapSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                  ),
                ),
              ]),
              originatingRequestId: v.intersect([
                NonEmptyStringSchema,
                v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
              ]),
              runtimeHints: v.intersect([
                RuntimeHintsSchema,
                v.pipe(
                  v.any(),
                  v.description(
                    'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                  ),
                ),
              ]),
            }),
          ),
          v.description("The state of the user's session with Amazon Lex V2."),
        ),
        requestAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    sValidator(
      'param',
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text',
    sValidator(
      'param',
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        text: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
          v.description('The text that the user entered. Amazon Lex V2 interprets this text.'),
        ),
        sessionState: v.optional(
          v.pipe(
            v.partial(
              v.object({
                dialogAction: v.intersect([
                  DialogActionSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The next step that Amazon Lex V2 should take in the conversation with a user.',
                    ),
                  ),
                ]),
                intent: v.intersect([
                  IntentSchema,
                  v.pipe(
                    v.any(),
                    v.description('The active intent that Amazon Lex V2 is processing.'),
                  ),
                ]),
                activeContexts: v.intersect([
                  ActiveContextsListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'One or more contexts that indicate to Amazon Lex V2 the context of a request. When a context is active, Amazon Lex V2 considers intents with the matching context as a trigger as the next intent in a session.',
                    ),
                  ),
                ]),
                sessionAttributes: v.intersect([
                  StringMapSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Map of key/value pairs representing session-specific context information. It contains application information passed between Amazon Lex V2 and a client application.',
                    ),
                  ),
                ]),
                originatingRequestId: v.intersect([
                  NonEmptyStringSchema,
                  v.pipe(v.any(), v.description('A unique identifier for a specific request.')),
                ]),
                runtimeHints: v.intersect([
                  RuntimeHintsSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'Hints for phrases that a customer is likely to use for a slot. Amazon Lex V2 uses the hints to help determine the correct value of a slot.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description("The state of the user's session with Amazon Lex V2."),
          ),
        ),
        requestAttributes: v.optional(
          v.pipe(
            v.record(v.string(), StringSchema),
            v.description(
              "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance#Content-Type',
    sValidator(
      'param',
      v.object({
        botId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
        botAliasId: v.string(),
        localeId: v.pipe(v.string(), v.minCodePoints(1)),
        sessionId: v.pipe(
          v.string(),
          v.regex(/[0-9a-zA-Z._:-]+/),
          v.minCodePoints(2),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-lex-session-state': v.optional(v.string()),
        'x-amz-lex-request-attributes': v.optional(v.string()),
        'content-type': v.pipe(v.string(), v.minCodePoints(1)),
        'response-content-type': v.optional(v.pipe(v.string(), v.minCodePoints(1))),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          inputStream: v.pipe(
            v.string(),
            v.description(
              'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
