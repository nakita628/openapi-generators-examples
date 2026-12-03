import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        checksum: z
          .string()
          .meta({
            description:
              "Checksum of the <code>$LATEST</code> version of the intent that should be used to create the new version. If you specify a checksum and the <code>$LATEST</code> version of the intent has a different checksum, Amazon Lex returns a <code>PreconditionFailedException</code> exception and doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/intents/:name',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intents/:name/versions/:version',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
        version: z
          .string()
          .regex(/\$LATEST|[0-9]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/intents/:name/versions/:version',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
        version: z
          .string()
          .regex(/[0-9]+/)
          .min(1)
          .max(64),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intents/:name/versions/',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/intents/',
    sValidator(
      'query',
      z.object({
        nextToken: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .exactOptional(),
        nameContains: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100)
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/intents/:name/versions/$LATEST',
    sValidator(
      'param',
      z.object({
        name: z
          .string()
          .regex(/^([A-Za-z]_?)+$/)
          .min(1)
          .max(100),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .min(0)
          .max(200)
          .meta({ description: 'A description of the intent.' })
          .exactOptional(),
        slots: z
          .array(SlotSchema)
          .min(0)
          .max(100)
          .meta({
            description:
              'An array of intent slots. At runtime, Amazon Lex elicits required slot values from the user using prompts defined in the slots. For more information, see <a>how-it-works</a>. ',
          })
          .exactOptional(),
        sampleUtterances: z
          .array(UtteranceSchema)
          .min(0)
          .max(1500)
          .meta({
            description:
              '<p>An array of utterances (strings) that a user might say to signal the intent. For example, "I want {PizzaSize} pizza", "Order {Quantity} {PizzaSize} pizzas". </p> <p>In each utterance, a slot name is enclosed in curly braces. </p>',
          })
          .exactOptional(),
        confirmationPrompt: z
          .object({
            messages: z
              .intersection(
                MessageListSchema,
                z
                  .any()
                  .meta({
                    description:
                      'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
                  }),
              )
              .exactOptional(),
            maxAttempts: z
              .intersection(
                PromptMaxAttemptsSchema,
                z
                  .any()
                  .meta({ description: 'The number of times to prompt the user for information.' }),
              )
              .exactOptional(),
            responseCard: z
              .intersection(
                ResponseCardSchema,
                z
                  .any()
                  .meta({
                    description:
                      'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
          })
          .exactOptional(),
        rejectionStatement: z
          .object({
            messages: z
              .intersection(
                MessageListSchema,
                z.any().meta({ description: 'A collection of message objects.' }),
              )
              .exactOptional(),
            responseCard: z
              .intersection(
                ResponseCardSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
          })
          .exactOptional(),
        followUpPrompt: z
          .object({
            prompt: z
              .intersection(
                PromptSchema,
                z.any().meta({ description: 'Prompts for information from the user. ' }),
              )
              .exactOptional(),
            rejectionStatement: z
              .intersection(
                StatementSchema,
                z
                  .any()
                  .meta({
                    description:
                      'If the user answers "no" to the question defined in the <code>prompt</code> field, Amazon Lex responds with this statement to acknowledge that the intent was canceled. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A prompt for additional activity after an intent is fulfilled. For example, after the <code>OrderPizza</code> intent is fulfilled, you might prompt the user to find out whether the user wants to order drinks.',
          })
          .exactOptional(),
        conclusionStatement: z
          .object({
            messages: z
              .intersection(
                MessageListSchema,
                z.any().meta({ description: 'A collection of message objects.' }),
              )
              .exactOptional(),
            responseCard: z
              .intersection(
                ResponseCardSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
          })
          .exactOptional(),
        dialogCodeHook: z
          .object({
            uri: z
              .intersection(
                LambdaARNSchema,
                z
                  .any()
                  .meta({ description: 'The Amazon Resource Name (ARN) of the Lambda function.' }),
              )
              .exactOptional(),
            messageVersion: z
              .intersection(
                MessageVersionSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The version of the request-response that you want Amazon Lex to use to invoke your Lambda function. For more information, see <a>using-lambda</a>.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              "Specifies a Lambda function that verifies requests to a bot or fulfills the user's request to a bot..",
          })
          .exactOptional(),
        fulfillmentActivity: z
          .object({
            type: z
              .intersection(
                FulfillmentActivityTypeSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' How the intent should be fulfilled, either by running a Lambda function or by returning the slot data to the client application. ',
                  }),
              )
              .exactOptional(),
            codeHook: z
              .intersection(
                CodeHookSchema,
                z
                  .any()
                  .meta({
                    description:
                      ' A description of the Lambda function that is run to fulfill the intent. ',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              '<p> Describes how the intent is fulfilled after the user provides all of the information required for the intent. You can provide a Lambda function to process the intent, or you can return the intent information to the client application. We recommend that you use a Lambda function so that the relevant logic lives in the Cloud and limit the client-side code primarily to presentation. If you need to update the logic, you only update the Lambda function; you don\'t need to upgrade your client application. </p> <p>Consider the following examples:</p> <ul> <li> <p>In a pizza ordering application, after the user provides all of the information for placing an order, you use a Lambda function to place an order with a pizzeria. </p> </li> <li> <p>In a gaming application, when a user says "pick up a rock," this information must go back to the client application so that it can perform the operation and update the graphics. In this case, you want Amazon Lex to return the intent data to the client. </p> </li> </ul>',
          })
          .exactOptional(),
        parentIntentSignature: z
          .string()
          .meta({
            description:
              'A unique identifier for the built-in intent to base this intent on. To find the signature for an intent, see <a href="https://developer.amazon.com/public/solutions/alexa/alexa-skills-kit/docs/built-in-intent-ref/standard-intents">Standard Built-in Intents</a> in the <i>Alexa Skills Kit</i>.',
          })
          .exactOptional(),
        checksum: z
          .string()
          .meta({
            description:
              "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new intent, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a intent, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
          })
          .exactOptional(),
        createVersion: z
          .boolean()
          .meta({
            description:
              'When set to <code>true</code> a new numbered version of the intent is created. This is the same as calling the <code>CreateIntentVersion</code> operation. If you do not specify <code>createVersion</code>, the default is <code>false</code>.',
          })
          .exactOptional(),
        kendraConfiguration: z
          .object({
            kendraIndex: z
              .intersection(
                KendraIndexArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the Amazon Kendra index that you want the AMAZON.KendraSearchIntent intent to search. The index must be in the same account and Region as the Amazon Lex bot. If the Amazon Kendra index does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
                  }),
              )
              .exactOptional(),
            queryFilterString: z
              .intersection(
                QueryFilterStringSchema,
                z
                  .any()
                  .meta({
                    description:
                      '<p>A query filter that Amazon Lex sends to Amazon Kendra to filter the response from the query. The filter is in the format defined by Amazon Kendra. For more information, see <a href="http://docs.aws.amazon.com/kendra/latest/dg/filtering.html">Filtering queries</a>.</p> <p>You can override this filter string with a new filter string at runtime.</p>',
                  }),
              )
              .exactOptional(),
            role: z
              .intersection(
                RoleArnSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of an IAM role that has permission to search the Amazon Kendra index. The role must be in the same account and Region as the Amazon Lex bot. If the role does not exist, you get an exception when you call the <code>PutIntent</code> operation.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides configuration information for the AMAZON.KendraSearchIntent intent. When you use this intent, Amazon Lex searches the specified Amazon Kendra index and returns documents from the index that match the user\'s utterance. For more information, see <a href="http://docs.aws.amazon.com/lex/latest/dg/built-in-intent-kendra-search.html"> AMAZON.KendraSearchIntent</a>.',
          })
          .exactOptional(),
        inputContexts: z
          .array(InputContextSchema)
          .min(0)
          .max(5)
          .meta({
            description:
              'An array of <code>InputContext</code> objects that lists the contexts that must be active for Amazon Lex to choose the intent in a conversation with the user.',
          })
          .exactOptional(),
        outputContexts: z
          .array(OutputContextSchema)
          .min(0)
          .max(10)
          .meta({
            description:
              'An array of <code>OutputContext</code> objects that lists the contexts that the intent activates when the intent is fulfilled.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
