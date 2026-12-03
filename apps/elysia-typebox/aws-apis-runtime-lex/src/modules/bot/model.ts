import { t, type UnwrapSchema } from 'elysia'
import {
  ActiveContextSchema,
  DialogActionTypeSchema,
  FulfillmentStateSchema,
  IntentNameSchema,
  IntentSummarySchema,
  MessageFormatTypeSchema,
  StringSchema,
  StringMapSchema,
  TextSchema,
} from '../../components/schemas'

export const BotModel = {
  PutSessionParams: t.Object({
    botName: t.String(),
    botAlias: t.String(),
    userId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  PutSessionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    accept: t.Optional(t.String()),
  }),
  PutSessionBody: t.Object({
    sessionAttributes: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
      }),
    ),
    dialogAction: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Intersect([DialogActionTypeSchema, t.Unknown()])),
          intentName: t.Optional(t.Intersect([IntentNameSchema, t.Unknown()])),
          slots: t.Optional(t.Intersect([StringMapSchema, t.Unknown()])),
          slotToElicit: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
          fulfillmentState: t.Optional(t.Intersect([FulfillmentStateSchema, t.Unknown()])),
          message: t.Optional(t.Intersect([TextSchema, t.Unknown()])),
          messageFormat: t.Optional(t.Intersect([MessageFormatTypeSchema, t.Unknown()])),
        },
        {
          description:
            'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
        },
      ),
    ),
    recentIntentSummaryView: t.Optional(
      t.Array(IntentSummarySchema, {
        minItems: 0,
        maxItems: 3,
        description:
          '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
      }),
    ),
    activeContexts: t.Optional(
      t.Array(ActiveContextSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
      }),
    ),
  }),
  DeleteSessionParams: t.Object({
    botName: t.String(),
    botAlias: t.String(),
    userId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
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
  GetSessionParams: t.Object({
    botName: t.String(),
    botAlias: t.String(),
    userId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  GetSessionQuery: t.Object({
    checkpointLabelFilter: t.Optional(
      t.String({ pattern: '[a-zA-Z0-9-]+', minLength: 1, maxLength: 255 }),
    ),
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
  PostContentParams: t.Object({
    botName: t.String(),
    botAlias: t.String(),
    userId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  PostContentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-lex-session-attributes': t.Optional(t.String()),
    'x-amz-lex-request-attributes': t.Optional(t.String()),
    'content-type': t.String(),
    accept: t.Optional(t.String()),
    'x-amz-lex-active-contexts': t.Optional(t.String()),
  }),
  PostContentBody: t.Object({
    inputStream: t.String({
      description:
        '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
    }),
  }),
  PostTextParams: t.Object({
    botName: t.String(),
    botAlias: t.String(),
    userId: t.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
  }),
  PostTextHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PostTextBody: t.Object({
    sessionAttributes: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
      }),
    ),
    requestAttributes: t.Optional(
      t.Record(t.String(), StringSchema, {
        description:
          '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
      }),
    ),
    inputText: t.String({
      minLength: 1,
      maxLength: 1024,
      description: 'The text that the user entered (Amazon Lex interprets this text).',
    }),
    activeContexts: t.Optional(
      t.Array(ActiveContextSchema, {
        minItems: 0,
        maxItems: 20,
        description:
          "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
      }),
    ),
  }),
} as const

export type BotModel = { [k in keyof typeof BotModel]: UnwrapSchema<(typeof BotModel)[k]> }
