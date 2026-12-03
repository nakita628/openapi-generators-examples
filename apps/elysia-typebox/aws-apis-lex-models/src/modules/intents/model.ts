import { t, type UnwrapSchema } from 'elysia'
import {
  CodeHookSchema,
  FulfillmentActivityTypeSchema,
  InputContextSchema,
  KendraIndexArnSchema,
  LambdaARNSchema,
  MessageListSchema,
  MessageVersionSchema,
  OutputContextSchema,
  PromptSchema,
  PromptMaxAttemptsSchema,
  QueryFilterStringSchema,
  ResponseCardSchema,
  SlotSchema,
  StatementSchema,
  UtteranceSchema,
  RoleArnSchema,
} from '../../components/schemas'

export const IntentsModel = {
  CreateIntentVersionParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  CreateIntentVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateIntentVersionBody: t.Object({
    checksum: t.Optional(
      t.String({
        description:
          "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
      }),
    ),
  }),
  DeleteIntentParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  DeleteIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIntentParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    version: t.String({ pattern: '\\$LATEST|[0-9]+', minLength: 1, maxLength: 64 }),
  }),
  GetIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DeleteIntentVersionParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    version: t.String({ pattern: '[0-9]+', minLength: 1, maxLength: 64 }),
  }),
  DeleteIntentVersionHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIntentVersionsParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  GetIntentVersionsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
  }),
  GetIntentVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GetIntentsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nameContains: t.Optional(
      t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
    ),
  }),
  GetIntentsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntentParams: t.Object({
    name: t.String({ pattern: '^([A-Za-z]_?)+$', minLength: 1, maxLength: 100 }),
  }),
  PutIntentHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutIntentBody: t.Object({
    description: t.Optional(
      t.String({ minLength: 0, maxLength: 200, description: 'A description of the intent.' }),
    ),
    slots: t.Optional(
      t.Array(SlotSchema, {
        minItems: 0,
        maxItems: 100,
        description:
          'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
      }),
    ),
    sampleUtterances: t.Optional(
      t.Array(UtteranceSchema, {
        minItems: 0,
        maxItems: 1500,
        description:
          '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
      }),
    ),
    confirmationPrompt: t.Optional(
      t.Object(
        {
          messages: t.Optional(t.Intersect([MessageListSchema, t.Unknown()])),
          maxAttempts: t.Optional(t.Intersect([PromptMaxAttemptsSchema, t.Unknown()])),
          responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
        },
        {
          description:
            'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
        },
      ),
    ),
    rejectionStatement: t.Optional(
      t.Object(
        {
          messages: t.Optional(t.Intersect([MessageListSchema, t.Unknown()])),
          responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
        },
        {
          description:
            'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        },
      ),
    ),
    followUpPrompt: t.Optional(
      t.Object(
        {
          prompt: t.Optional(t.Intersect([PromptSchema, t.Unknown()])),
          rejectionStatement: t.Optional(t.Intersect([StatementSchema, t.Unknown()])),
        },
        {
          description:
            'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
        },
      ),
    ),
    conclusionStatement: t.Optional(
      t.Object(
        {
          messages: t.Optional(t.Intersect([MessageListSchema, t.Unknown()])),
          responseCard: t.Optional(t.Intersect([ResponseCardSchema, t.Unknown()])),
        },
        {
          description:
            'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        },
      ),
    ),
    dialogCodeHook: t.Optional(
      t.Object(
        {
          uri: t.Optional(t.Intersect([LambdaARNSchema, t.Unknown()])),
          messageVersion: t.Optional(t.Intersect([MessageVersionSchema, t.Unknown()])),
        },
        {
          description:
            "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
        },
      ),
    ),
    fulfillmentActivity: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Intersect([FulfillmentActivityTypeSchema, t.Unknown()])),
          codeHook: t.Optional(t.Intersect([CodeHookSchema, t.Unknown()])),
        },
        {
          description:
            '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
        },
      ),
    ),
    parentIntentSignature: t.Optional(
      t.String({
        description:
          'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
      }),
    ),
    checksum: t.Optional(
      t.String({
        description:
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
      }),
    ),
    createVersion: t.Optional(
      t.Boolean({
        description:
          'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
      }),
    ),
    kendraConfiguration: t.Optional(
      t.Object(
        {
          kendraIndex: t.Optional(t.Intersect([KendraIndexArnSchema, t.Unknown()])),
          queryFilterString: t.Optional(t.Intersect([QueryFilterStringSchema, t.Unknown()])),
          role: t.Optional(t.Intersect([RoleArnSchema, t.Unknown()])),
        },
        {
          description:
            'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        },
      ),
    ),
    inputContexts: t.Optional(
      t.Array(InputContextSchema, {
        minItems: 0,
        maxItems: 5,
        description:
          'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
      }),
    ),
    outputContexts: t.Optional(
      t.Array(OutputContextSchema, {
        minItems: 0,
        maxItems: 10,
        description:
          'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
      }),
    ),
  }),
} as const

export type IntentsModel = {
  [k in keyof typeof IntentsModel]: UnwrapSchema<(typeof IntentsModel)[k]>
}
