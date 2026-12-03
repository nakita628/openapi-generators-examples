import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  DeleteSessionResponseSchema,
  AccessDeniedExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  GetSessionResponseSchema,
  PutSessionResponseSchema,
  MessageSchema,
  DialogActionSchema,
  IntentSchema,
  ActiveContextsListSchema,
  StringMapSchema,
  NonEmptyStringSchema,
  RuntimeHintsSchema,
  StringSchema,
  DependencyFailedExceptionSchema,
  BadGatewayExceptionSchema,
  RecognizeTextResponseSchema,
  RecognizeUtteranceResponseSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const botsHandler = new Hono()
  .get(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    describeRoute({
      operationId: 'GetSession',
      description:
        "<p>Returns session information for a specified bot, alias, and user.</p> <p>For example, you can use this operation to retrieve session information for a user that has left a long-running session in use.</p> <p>If the bot, alias, or session identifier doesn't exist, Amazon Lex V2 returns a <code>BadRequestException</code>. If the locale doesn't exist or is not enabled for the alias, you receive a <code>BadRequestException</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetSessionResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
          botAliasId: Type.String(),
          localeId: Type.String({ minLength: 1 }),
          sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    describeRoute({
      operationId: 'PutSession',
      description:
        'Creates a new session or modifies an existing session with an Amazon Lex V2 bot. Use this operation to enable your application to set the state of the bot.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PutSessionResponseSchema)) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'DependencyFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyFailedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
          botAliasId: Type.String(),
          localeId: Type.String({ minLength: 1 }),
          sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId',
    describeRoute({
      operationId: 'DeleteSession',
      description:
        "<p>Removes session information for a specified bot, alias, and user ID. </p> <p>You can use this operation to restart a conversation with a bot. When you remove a session, the entire history of the session is removed so that you can start again.</p> <p>You don't need to delete a session. Sessions have a time limit and will expire. Set the session time limit when you create the bot. The default is 5 minutes, but you can specify anything between 1 minute and 24 hours.</p> <p>If you specify a bot or alias ID that doesn't exist, you receive a <code>BadRequestException.</code> </p> <p>If the locale doesn't exist in the bot, or if the locale hasn't been enables for the alias, you receive a <code>BadRequestException</code>.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DeleteSessionResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
          botAliasId: Type.String(),
          localeId: Type.String({ minLength: 1 }),
          sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/text',
    describeRoute({
      operationId: 'RecognizeText',
      description:
        '<p>Sends user input to Amazon Lex V2. Client applications use this API to send requests to Amazon Lex V2 at runtime. Amazon Lex V2 then interprets the user input using the machine learning model that it build for the bot.</p> <p>In response, Amazon Lex V2 returns the next message to convey to the user and an optional response card to display.</p> <p>If the optional post-fulfillment response is specified, the messages are returned as follows. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/API_PostFulfillmentStatusSpecification.html">PostFulfillmentStatusSpecification</a>.</p> <ul> <li> <p> <b>Success message</b> - Returned if the Lambda function completes successfully and the intent state is fulfilled or ready fulfillment if the message is present.</p> </li> <li> <p> <b>Failed message</b> - The failed message is returned if the Lambda function throws an exception or if the Lambda function returns a failed intent state without a message.</p> </li> <li> <p> <b>Timeout message</b> - If you don\'t configure a timeout message and a timeout, and the Lambda function doesn\'t return within 30 seconds, the timeout message is returned. If you configure a timeout, the timeout message is returned when the period times out. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete.html">Completion message</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecognizeTextResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'DependencyFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyFailedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
          botAliasId: Type.String(),
          localeId: Type.String({ minLength: 1 }),
          sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                    Type.Any({
                      description: 'The active intent that Amazon Lex V2 is processing.',
                    }),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/bots/:botId/botAliases/:botAliasId/botLocales/:localeId/sessions/:sessionId/utterance#Content-Type',
    describeRoute({
      operationId: 'RecognizeUtterance',
      description:
        '<p>Sends user input to Amazon Lex V2. You can send text or speech. Clients use this API to send text and audio requests to Amazon Lex V2 at runtime. Amazon Lex V2 interprets the user input using the machine learning model built for the bot.</p> <p>The following request fields must be compressed with gzip and then base64 encoded before you send them to Amazon Lex V2. </p> <ul> <li> <p>requestAttributes</p> </li> <li> <p>sessionState</p> </li> </ul> <p>The following response fields are compressed using gzip and then base64 encoded by Amazon Lex V2. Before you can use these fields, you must decode and decompress them. </p> <ul> <li> <p>inputTranscript</p> </li> <li> <p>interpretations</p> </li> <li> <p>messages</p> </li> <li> <p>requestAttributes</p> </li> <li> <p>sessionState</p> </li> </ul> <p>The example contains a Java application that compresses and encodes a Java object to send to Amazon Lex V2, and a second that decodes and decompresses a response from Amazon Lex V2.</p> <p>If the optional post-fulfillment response is specified, the messages are returned as follows. For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/API_PostFulfillmentStatusSpecification.html">PostFulfillmentStatusSpecification</a>.</p> <ul> <li> <p> <b>Success message</b> - Returned if the Lambda function completes successfully and the intent state is fulfilled or ready fulfillment if the message is present.</p> </li> <li> <p> <b>Failed message</b> - The failed message is returned if the Lambda function throws an exception or if the Lambda function returns a failed intent state without a message.</p> </li> <li> <p> <b>Timeout message</b> - If you don\'t configure a timeout message and a timeout, and the Lambda function doesn\'t return within 30 seconds, the timeout message is returned. If you configure a timeout, the timeout message is returned when the period times out. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/streaming-progress.html#progress-complete.html">Completion message</a>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(RecognizeUtteranceResponseSchema)),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AccessDeniedExceptionSchema)),
            },
          },
        },
        '481': {
          description: 'ResourceNotFoundException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ResourceNotFoundExceptionSchema)),
            },
          },
        },
        '482': {
          description: 'ValidationException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ValidationExceptionSchema)) },
          },
        },
        '483': {
          description: 'ThrottlingException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ThrottlingExceptionSchema)) },
          },
        },
        '484': {
          description: 'InternalServerException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InternalServerExceptionSchema)),
            },
          },
        },
        '485': {
          description: 'ConflictException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConflictExceptionSchema)) },
          },
        },
        '486': {
          description: 'DependencyFailedException',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DependencyFailedExceptionSchema)),
            },
          },
        },
        '487': {
          description: 'BadGatewayException',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(BadGatewayExceptionSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          botId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
          botAliasId: Type.String(),
          localeId: Type.String({ minLength: 1 }),
          sessionId: Type.String({ pattern: '[0-9a-zA-Z._:-]+', minLength: 2, maxLength: 100 }),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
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
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          inputStream: Type.Optional(
            Type.String({
              description:
                'User input in PCM or Opus audio format or text format as described in the <code>requestContentType</code> parameter.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
