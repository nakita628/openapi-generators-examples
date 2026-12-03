import { t, type UnwrapSchema } from 'elysia'
import {
  ActiveContextsListSchema,
  DialogActionSchema,
  IntentSchema,
  MessageSchema,
  NonEmptyStringSchema,
  RuntimeHintsSchema,
  StringSchema,
  StringMapSchema,
} from '../../components/schemas'

export const BotsModel = {
  GetSessionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botAliasId: t.String(),
    localeId: t.String({ minLength: 1 }),
    sessionId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  GetSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutSessionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botAliasId: t.String(),
    localeId: t.String({ minLength: 1 }),
    sessionId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  PutSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    responsecontenttype: t.Optional(t.String({ minLength: 1 })),
  }),
  PutSessionBody: t.Object({
    messages: t.Optional(
      t.Array(MessageSchema, {
        maxItems: 10,
        description:
          'A list of messages to send to the user. Messages are sent in the order that they are defined in the list.',
      }),
    ),
    sessionState: t.Object(
      {
        dialogAction: t.Optional(t.Intersect([DialogActionSchema, t.Unknown()])),
        intent: t.Optional(t.Intersect([IntentSchema, t.Unknown()])),
        activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
        sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
        originatingRequestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
        runtimeHints: t.Optional(t.Intersect([RuntimeHintsSchema, t.Unknown()])),
      },
      { description: "The state of the user's session with Amazon Lex V2." },
    ),
    requestAttributes: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          "<p>Request-specific information passed between Amazon Lex V2 and the client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
      }),
    ),
  }),
  DeleteSessionParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botAliasId: t.String(),
    localeId: t.String({ minLength: 1 }),
    sessionId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  DeleteSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RecognizeTextParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botAliasId: t.String(),
    localeId: t.String({ minLength: 1 }),
    sessionId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  RecognizeTextHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  RecognizeTextBody: t.Object({
    text: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The text that the user entered. Amazon Lex V2 interprets this text.',
    }),
    sessionState: t.Optional(
      t.Object(
        {
          dialogAction: t.Optional(t.Intersect([DialogActionSchema, t.Unknown()])),
          intent: t.Optional(t.Intersect([IntentSchema, t.Unknown()])),
          activeContexts: t.Optional(t.Intersect([ActiveContextsListSchema, t.Unknown()])),
          sessionAttributes: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
          originatingRequestId: t.Optional(t.Intersect([NonEmptyStringSchema, t.Unknown()])),
          runtimeHints: t.Optional(t.Intersect([RuntimeHintsSchema, t.Unknown()])),
        },
        { description: "The state of the user's session with Amazon Lex V2." },
      ),
    ),
    requestAttributes: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          "<p>Request-specific information passed between the client application and Amazon Lex V2 </p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don't create any request attributes with the prefix <code>x-amz-lex:</code>.</p>",
      }),
    ),
  }),
  RecognizeUtteranceParams: t.Object({
    botId: t.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
    botAliasId: t.String(),
    localeId: t.String({ minLength: 1 }),
    sessionId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  RecognizeUtteranceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-lex-session-state': t.Optional(t.String()),
    'x-amz-lex-request-attributes': t.Optional(t.String()),
    'content-type': t.String({ minLength: 1 }),
    'response-content-type': t.Optional(t.String({ minLength: 1 })),
  }),
  RecognizeUtteranceBody: t.Object({
    inputStream: t.Optional(
      t.String({
        description:
          'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
      }),
    ),
  }),
} as const

export type BotsModel = { [k in keyof typeof BotsModel]: UnwrapSchema<(typeof BotsModel)[k]> }
