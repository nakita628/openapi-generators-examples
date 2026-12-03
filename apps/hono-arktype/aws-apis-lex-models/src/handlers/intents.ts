import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  MessageListSchema,
  PromptMaxAttemptsSchema,
  ResponseCardSchema,
  SlotSchema,
  UtteranceSchema,
  PromptSchema,
  StatementSchema,
  LambdaARNSchema,
  MessageVersionSchema,
  FulfillmentActivityTypeSchema,
  CodeHookSchema,
  KendraIndexArnSchema,
  QueryFilterStringSchema,
  RoleArnSchema,
  InputContextSchema,
  OutputContextSchema,
} from '../components'

export const intentsHandler = new Hono()
  .post(
    '/intents/:name/versions',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
        'checksum?': type('string').describe(
          "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/intents/:name',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  .get(
    '/intents/:name/versions/:version',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        version: type('string')
          .and(/\$LATEST|[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  .delete(
    '/intents/:name/versions/:version',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        version: type('string')
          .and(/[0-9]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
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
  .get(
    '/intents/:name/versions/',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
      }),
    ),
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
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
  .get(
    '/intents/',
    sValidator(
      'query',
      type({
        'nextToken?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 50'),
        'nameContains?': type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
  .put(
    '/intents/:name/versions/$LATEST',
    sValidator(
      'param',
      type({
        name: type('string')
          .and(/^([A-Za-z]_?)+$/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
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
        'description?': type('string')
          .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('A description of the intent.'),
        'slots?': type(type(SlotSchema).array())
          .and(type('0 <= unknown[] <= 100'))
          .describe(
            'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
          ),
        'sampleUtterances?': type(type(UtteranceSchema).array())
          .and(type('0 <= unknown[] <= 1500'))
          .describe(
            '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
          ),
        'confirmationPrompt?': type({
          'messages?': type(MessageListSchema).and(
            type('unknown').describe(
              'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
            ),
          ),
          'maxAttempts?': type(PromptMaxAttemptsSchema).and(
            type('unknown').describe('The number of times to prompt the user for information.'),
          ),
          'responseCard?': type(ResponseCardSchema).and(
            type('unknown').describe(
              'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
            ),
          ),
        }).describe(
          'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
        ),
        'rejectionStatement?': type({
          'messages?': type(MessageListSchema).and(
            type('unknown').describe('A collection of message objects.'),
          ),
          'responseCard?': type(ResponseCardSchema).and(
            type('unknown').describe(
              ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
            ),
          ),
        }).describe(
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        ),
        'followUpPrompt?': type({
          'prompt?': type(PromptSchema).and(
            type('unknown').describe('Prompts for information from the user. '),
          ),
          'rejectionStatement?': type(StatementSchema).and(
            type('unknown').describe(
              'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
            ),
          ),
        }).describe(
          'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
        ),
        'conclusionStatement?': type({
          'messages?': type(MessageListSchema).and(
            type('unknown').describe('A collection of message objects.'),
          ),
          'responseCard?': type(ResponseCardSchema).and(
            type('unknown').describe(
              ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
            ),
          ),
        }).describe(
          'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
        ),
        'dialogCodeHook?': type({
          'uri?': type(LambdaARNSchema).and(
            type('unknown').describe('The Amazon Resource Name (ARN) of the Lambda function.'),
          ),
          'messageVersion?': type(MessageVersionSchema).and(
            type('unknown').describe(
              'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
            ),
          ),
        }).describe(
          "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
        ),
        'fulfillmentActivity?': type({
          'type?': type(FulfillmentActivityTypeSchema).and(
            type('unknown').describe(
              ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
            ),
          ),
          'codeHook?': type(CodeHookSchema).and(
            type('unknown').describe(
              ' A description of the Lambda function that is run to fulfill the intent. ',
            ),
          ),
        }).describe(
          '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
        ),
        'parentIntentSignature?': type('string').describe(
          'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
        ),
        'checksum?': type('string').describe(
          "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
        ),
        'createVersion?': type('boolean').describe(
          'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
        ),
        'kendraConfiguration?': type({
          'kendraIndex?': type(KendraIndexArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
            ),
          ),
          'queryFilterString?': type(QueryFilterStringSchema).and(
            type('unknown').describe(
              '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
            ),
          ),
          'role?': type(RoleArnSchema).and(
            type('unknown').describe(
              'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
            ),
          ),
        }).describe(
          'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
        ),
        'inputContexts?': type(type(InputContextSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe(
            'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          ),
        'outputContexts?': type(type(OutputContextSchema).array())
          .and(type('0 <= unknown[] <= 10'))
          .describe(
            'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
