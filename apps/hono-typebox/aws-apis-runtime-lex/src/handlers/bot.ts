import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  StringSchema,
  ActiveContextSchema,
  DialogActionTypeSchema,
  IntentNameSchema,
  StringMapSchema,
  FulfillmentStateSchema,
  TextSchema,
  MessageFormatTypeSchema,
  IntentSummarySchema,
} from '../components'

export const botHandler = new Hono()
  .post(
    '/bot/:botName/alias/:botAlias/user/:userId/session',
    tbValidator(
      'param',
      Type.Object({
        botName: Type.String(),
        botAlias: Type.String(),
        userId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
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
        accept: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        sessionAttributes: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              'Map of key/value pairs representing the session-specific context information. It contains application information passed between Amazon Lex and a client application.',
          }),
        ),
        dialogAction: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.Intersect([
                  DialogActionTypeSchema,
                  Type.Any({
                    description:
                      '<p>The next action that the bot should take in its interaction with the user. The possible values are:</p> <ul> <li> <p> <code>ConfirmIntent</code> - The next action is asking the user if the intent is complete and ready to be fulfilled. This is a yes/no question such as "Place the order?"</p> </li> <li> <p> <code>Close</code> - Indicates that the there will not be a response from the user. For example, the statement "Your order has been placed" does not require a response.</p> </li> <li> <p> <code>Delegate</code> - The next action is determined by Amazon Lex.</p> </li> <li> <p> <code>ElicitIntent</code> - The next action is to determine the intent that the user wants to fulfill.</p> </li> <li> <p> <code>ElicitSlot</code> - The next action is to elicit a slot value from the user.</p> </li> </ul>',
                  }),
                ]),
              ),
              intentName: Type.Optional(
                Type.Intersect([
                  IntentNameSchema,
                  Type.Any({ description: 'The name of the intent.' }),
                ]),
              ),
              slots: Type.Optional(
                Type.Intersect([
                  StringMapSchema,
                  Type.Any({
                    description: 'Map of the slots that have been gathered and their values. ',
                  }),
                ]),
              ),
              slotToElicit: Type.Optional(
                Type.Intersect([
                  StringSchema,
                  Type.Any({
                    description: 'The name of the slot that should be elicited from the user.',
                  }),
                ]),
              ),
              fulfillmentState: Type.Optional(
                Type.Intersect([
                  FulfillmentStateSchema,
                  Type.Any({
                    description:
                      '<p>The fulfillment state of the intent. The possible values are:</p> <ul> <li> <p> <code>Failed</code> - The Lambda function associated with the intent failed to fulfill the intent.</p> </li> <li> <p> <code>Fulfilled</code> - The intent has fulfilled by the Lambda function associated with the intent. </p> </li> <li> <p> <code>ReadyForFulfillment</code> - All of the information necessary for the intent is present and the intent ready to be fulfilled by the client application.</p> </li> </ul>',
                  }),
                ]),
              ),
              message: Type.Optional(
                Type.Intersect([
                  TextSchema,
                  Type.Any({
                    description:
                      "The message that should be shown to the user. If you don't specify a message, Amazon Lex will use the message configured for the intent.",
                  }),
                ]),
              ),
              messageFormat: Type.Optional(
                Type.Intersect([
                  MessageFormatTypeSchema,
                  Type.Any({
                    description:
                      '<ul> <li> <p> <code>PlainText</code> - The message contains plain UTF-8 text.</p> </li> <li> <p> <code>CustomPayload</code> - The message is a custom format for the client.</p> </li> <li> <p> <code>SSML</code> - The message contains text formatted for voice output.</p> </li> <li> <p> <code>Composite</code> - The message contains an escaped JSON object containing one or more messages. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/howitworks-manage-prompts.html">Message Groups</a>. </p> </li> </ul>',
                  }),
                ]),
              ),
            },
            {
              description:
                'Describes the next action that the bot should take in its interaction with the user and provides information about the context in which the action takes place. Use the <code>DialogAction</code> data type to set the interaction to a specific state, or to return the interaction to a previous state.',
            },
          ),
        ),
        recentIntentSummaryView: Type.Optional(
          Type.Array(IntentSummarySchema, {
            minItems: 0,
            maxItems: 3,
            description:
              '<p>A summary of the recent intents for the bot. You can use the intent summary view to set a checkpoint label on an intent and modify attributes of intents. You can also use it to remove or add intent summary objects to the list.</p> <p>An intent that you modify or add to the list must make sense for the bot. For example, the intent name must be valid for the bot. You must provide valid values for:</p> <ul> <li> <p> <code>intentName</code> </p> </li> <li> <p>slot names</p> </li> <li> <p> <code>slotToElict</code> </p> </li> </ul> <p>If you send the <code>recentIntentSummaryView</code> parameter in a <code>PutSession</code> request, the contents of the new summary view replaces the old summary view. For example, if a <code>GetSession</code> request returns three intents in the summary view and you call <code>PutSession</code> with one intent in the summary view, the next call to <code>GetSession</code> will only return one intent.</p>',
          }),
        ),
        activeContexts: Type.Optional(
          Type.Array(ActiveContextSchema, {
            minItems: 0,
            maxItems: 20,
            description:
              "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bot/:botName/alias/:botAlias/user/:userId/session',
    tbValidator(
      'param',
      Type.Object({
        botName: Type.String(),
        botAlias: Type.String(),
        userId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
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
  .get(
    '/bot/:botName/alias/:botAlias/user/:userId/session/',
    tbValidator(
      'param',
      Type.Object({
        botName: Type.String(),
        botAlias: Type.String(),
        userId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        checkpointLabelFilter: Type.Optional(
          Type.String({ pattern: '[a-zA-Z0-9-]+', minLength: 1, maxLength: 255 }),
        ),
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
    '/bot/:botName/alias/:botAlias/user/:userId/content#Content-Type',
    tbValidator(
      'param',
      Type.Object({
        botName: Type.String(),
        botAlias: Type.String(),
        userId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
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
        'x-amz-lex-session-attributes': Type.Optional(Type.String()),
        'x-amz-lex-request-attributes': Type.Optional(Type.String()),
        'content-type': Type.String(),
        accept: Type.Optional(Type.String()),
        'x-amz-lex-active-contexts': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        inputStream: Type.String({
          description:
            '<p> User input in PCM or Opus audio format or text format as described in the <code>Content-Type</code> HTTP header. </p> <p>You can stream audio data to Amazon Lex or you can create a local buffer that captures all of the audio data before sending. In general, you get better performance if you stream audio data rather than buffering the data locally.</p>',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bot/:botName/alias/:botAlias/user/:userId/text',
    tbValidator(
      'param',
      Type.Object({
        botName: Type.String(),
        botAlias: Type.String(),
        userId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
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
        sessionAttributes: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              '<p>Application-specific information passed between Amazon Lex and a client application.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-session-attribs">Setting Session Attributes</a>.</p>',
          }),
        ),
        requestAttributes: Type.Optional(
          Type.Record(Type.String(), StringSchema, {
            description:
              '<p>Request-specific information passed between Amazon Lex and a client application.</p> <p>The namespace <code>x-amz-lex:</code> is reserved for special attributes. Don\'t create any request attributes with the prefix <code>x-amz-lex:</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/context-mgmt.html#context-mgmt-request-attribs">Setting Request Attributes</a>.</p>',
          }),
        ),
        inputText: Type.String({
          minLength: 1,
          maxLength: 1024,
          description: 'The text that the user entered (Amazon Lex interprets this text).',
        }),
        activeContexts: Type.Optional(
          Type.Array(ActiveContextSchema, {
            minItems: 0,
            maxItems: 20,
            description:
              "<p>A list of contexts active for the request. A context can be activated when a previous intent is fulfilled, or by including the context in the request,</p> <p>If you don't specify a list of contexts, Amazon Lex will use the current list of contexts for the session. If you specify an empty list, all contexts for the session are cleared.</p>",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
