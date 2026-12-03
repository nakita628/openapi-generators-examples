import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  VersionSchema,
  IntentSchema,
  MessageListSchema,
  PromptMaxAttemptsSchema,
  ResponseCardSchema,
  TagSchema,
  LogSettingsRequestListSchema,
  IamRoleArnSchema,
} from '../components'

export const botsHandler = new Hono()
  .post(
    '/bots/:name/versions',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
      v.partial(
        v.object({
          checksum: v.pipe(
            v.string(),
            v.description(
              "Identifies a specific revision of the <code>$LATEST</code> version of the bot. If you specify a checksum and the <code>$LATEST</code> version of the bot has a different checksum, a <code>PreconditionFailedException</code> exception is returned and Amazon Lex doesn't publish a new version. If you don't specify a checksum, Amazon Lex publishes the <code>$LATEST</code> version.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
  .get(
    '/bots/:botName/aliases/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
  .put(
    '/bots/:botName/aliases/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description('A description of the alias.'),
          ),
        ),
        botVersion: v.pipe(
          v.pipe(v.string(), v.regex(/\$LATEST|[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
          v.description('The version of the bot.'),
        ),
        checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot alias, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot alias, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
            ),
          ),
        ),
        conversationLogs: v.optional(
          v.pipe(
            v.partial(
              v.object({
                logSettings: v.intersect([
                  LogSettingsRequestListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The settings for your conversation logs. You can log the conversation text, conversation audio, or both.',
                    ),
                  ),
                ]),
                iamRoleArn: v.intersect([
                  IamRoleArnSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The Amazon Resource Name (ARN) of an IAM role with permission to write to your CloudWatch Logs for text logs and your S3 bucket for audio logs. If audio encryption is enabled, this role also provides access permission for the AWS KMS key used for encrypting audio logs. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/conversation-logs-role-and-policy.html">Creating an IAM Role and Policy for Conversation Logs</a>.',
                    ),
                  ),
                ]),
              }),
            ),
            v.description('Provides the settings needed for conversation logs.'),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              "A list of tags to add to the bot alias. You can only add tags when you create an alias, you can't use the <code>PutBotAlias</code> operation to update the tags on a bot alias. To update tags, use the <code>TagResource</code> operation.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/bots/:botName/aliases/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
  .get(
    '/bots/:botName/aliases/:aliasName/channels/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        aliasName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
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
  .delete(
    '/bots/:botName/aliases/:aliasName/channels/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        aliasName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(1),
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
  .delete(
    '/bots/:name/versions/:version',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        version: v.pipe(v.string(), v.regex(/[0-9]+/), v.minCodePoints(1), v.maxCodePoints(64)),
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
  .delete(
    '/bots/:botName/utterances/:userId',
    sValidator(
      'param',
      v.object({
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        userId: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(100)),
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
  .get(
    '/bots/:name/versions/:versionoralias',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        versionoralias: v.string(),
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
  .get(
    '/bots/:botName/aliases/',
    sValidator(
      'param',
      v.object({
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nameContains: v.pipe(
            v.string(),
            v.regex(/^([A-Za-z]_?)+$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
        }),
      ),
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
  .get(
    '/bots/:botName/aliases/:aliasName/channels/',
    sValidator(
      'param',
      v.object({
        botName: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
        aliasName: v.pipe(
          v.string(),
          v.regex(/^(-|^([A-Za-z]_?)+$)$/),
          v.minCodePoints(1),
          v.maxCodePoints(100),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nameContains: v.pipe(
            v.string(),
            v.regex(/^([A-Za-z]_?)+$/),
            v.minCodePoints(1),
            v.maxCodePoints(100),
          ),
        }),
      ),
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
  .get(
    '/bots/:name/versions/',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
        }),
      ),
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
  .get(
    '/bots/',
    sValidator(
      'query',
      v.partial(
        v.object({
          nextToken: v.string(),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(50),
          ),
          nameContains: v.pipe(
            v.string(),
            v.regex(/^([A-Za-z]_?)+$/),
            v.minCodePoints(2),
            v.maxCodePoints(50),
          ),
        }),
      ),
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
  .get(
    '/bots/:botname/utterances#view=aggregation&bot_versions&status_type',
    sValidator(
      'param',
      v.object({
        botname: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        bot_versions: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(VersionSchema),
          v.minLength(1),
          v.maxLength(5),
        ),
        status_type: v.picklist(['Detected', 'Missed']),
        view: v.literal('aggregation'),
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
  .put(
    '/bots/:name/versions/$LATEST',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.string(),
          v.regex(/^([A-Za-z]_?)+$/),
          v.minCodePoints(2),
          v.maxCodePoints(50),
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
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(200)),
            v.description('A description of the bot.'),
          ),
        ),
        intents: v.optional(
          v.pipe(
            v.array(IntentSchema),
            v.description(
              'An array of <code>Intent</code> objects. Each intent represents a command that a user can express. For example, a pizza ordering bot might support an OrderPizza intent. For more information, see <a>how-it-works</a>.',
            ),
          ),
        ),
        enableModelImprovements: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              '<p>Set to <code>true</code> to enable access to natural language understanding improvements. </p> <p>When you set the <code>enableModelImprovements</code> parameter to <code>true</code> you can use the <code>nluIntentConfidenceThreshold</code> parameter to configure confidence scores. For more information, see <a href="https://docs.aws.amazon.com/lex/latest/dg/confidence-scores.html">Confidence Scores</a>.</p> <p>You can only set the <code>enableModelImprovements</code> parameter in certain Regions. If you set the parameter to <code>true</code>, your bot has access to accuracy improvements.</p> <p>The Regions where you can set the <code>enableModelImprovements</code> parameter to <code>true</code> are:</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default. In these Regions setting the parameter to <code>false</code> throws a <code>ValidationException</code> exception.</p>',
            ),
          ),
        ),
        nluIntentConfidenceThreshold: v.optional(
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
            v.description(
              '<p>Determines the threshold where Amazon Lex will insert the <code>AMAZON.FallbackIntent</code>, <code>AMAZON.KendraSearchIntent</code>, or both when returning alternative intents in a <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostContent.html">PostContent</a> or <a href="https://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> response. <code>AMAZON.FallbackIntent</code> and <code>AMAZON.KendraSearchIntent</code> are only inserted if they are configured for the bot.</p> <p>You must set the <code>enableModelImprovements</code> parameter to <code>true</code> to use confidence scores in the following regions.</p> <ul> <li> <p>US East (N. Virginia) (us-east-1)</p> </li> <li> <p>US West (Oregon) (us-west-2)</p> </li> <li> <p>Asia Pacific (Sydney) (ap-southeast-2)</p> </li> <li> <p>EU (Ireland) (eu-west-1)</p> </li> </ul> <p>In other Regions, the <code>enableModelImprovements</code> parameter is set to <code>true</code> by default.</p> <p>For example, suppose a bot is configured with the confidence threshold of 0.80 and the <code>AMAZON.FallbackIntent</code>. Amazon Lex returns three alternative intents with the following confidence scores: IntentA (0.70), IntentB (0.60), IntentC (0.50). The response from the <code>PostText</code> operation would be:</p> <ul> <li> <p>AMAZON.FallbackIntent</p> </li> <li> <p>IntentA</p> </li> <li> <p>IntentB</p> </li> <li> <p>IntentC</p> </li> </ul>',
            ),
          ),
        ),
        clarificationPrompt: v.optional(
          v.pipe(
            v.partial(
              v.object({
                messages: v.intersect([
                  MessageListSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'An array of objects, each of which provides a message string and its type. You can specify the message string in plain text or in Speech Synthesis Markup Language (SSML).',
                    ),
                  ),
                ]),
                maxAttempts: v.intersect([
                  PromptMaxAttemptsSchema,
                  v.pipe(
                    v.any(),
                    v.description('The number of times to prompt the user for information.'),
                  ),
                ]),
                responseCard: v.intersect([
                  ResponseCardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'A response card. Amazon Lex uses this prompt at runtime, in the <code>PostText</code> API response. It substitutes session attributes and slot values for placeholders in the response card. For more information, see <a>ex-resp-card</a>. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'Obtains information from the user. To define a prompt, provide one or more messages and specify the number of attempts to get information from the user. If you provide more than one message, Amazon Lex chooses one of the messages to use to prompt the user. For more information, see <a>how-it-works</a>.',
            ),
          ),
        ),
        abortStatement: v.optional(
          v.pipe(
            v.partial(
              v.object({
                messages: v.intersect([
                  MessageListSchema,
                  v.pipe(v.any(), v.description('A collection of message objects.')),
                ]),
                responseCard: v.intersect([
                  ResponseCardSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      ' At runtime, if the client is using the <a href="http://docs.aws.amazon.com/lex/latest/dg/API_runtime_PostText.html">PostText</a> API, Amazon Lex includes the response card in the response. It substitutes all of the session attributes and slot values for placeholders in the response card. ',
                    ),
                  ),
                ]),
              }),
            ),
            v.description(
              'A collection of messages that convey information to the user. At runtime, Amazon Lex selects the message to convey. ',
            ),
          ),
        ),
        idleSessionTTLInSeconds: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(86400)),
            v.description(
              "<p>The maximum time in seconds that Amazon Lex retains the data gathered in a conversation.</p> <p>A user interaction session remains active for the amount of time specified. If no conversation occurs during this time, the session expires and Amazon Lex deletes any data provided before the timeout.</p> <p>For example, suppose that a user chooses the OrderPizza intent, but gets sidetracked halfway through placing an order. If the user doesn't complete the order within the specified time, Amazon Lex discards the slot information that it gathered, and the user must start over.</p> <p>If you don't include the <code>idleSessionTTLInSeconds</code> element in a <code>PutBot</code> operation request, Amazon Lex uses the default value. This is also true if the request replaces an existing bot.</p> <p>The default is 300 seconds (5 minutes).</p>",
            ),
          ),
        ),
        voiceId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The Amazon Polly voice ID that you want Amazon Lex to use for voice interactions with the user. The locale configured for the voice must match the locale of the bot. For more information, see <a href="https://docs.aws.amazon.com/polly/latest/dg/voicelist.html">Voices in Amazon Polly</a> in the <i>Amazon Polly Developer Guide</i>.',
            ),
          ),
        ),
        checksum: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "<p>Identifies a specific revision of the <code>$LATEST</code> version.</p> <p>When you create a new bot, leave the <code>checksum</code> field blank. If you specify a checksum you get a <code>BadRequestException</code> exception.</p> <p>When you want to update a bot, set the <code>checksum</code> field to the checksum of the most recent revision of the <code>$LATEST</code> version. If you don't specify the <code> checksum</code> field, or if the checksum does not match the <code>$LATEST</code> version, you get a <code>PreconditionFailedException</code> exception.</p>",
            ),
          ),
        ),
        processBehavior: v.optional(
          v.pipe(
            v.picklist(['SAVE', 'BUILD']),
            v.description(
              "<p>If you set the <code>processBehavior</code> element to <code>BUILD</code>, Amazon Lex builds the bot so that it can be run. If you set the element to <code>SAVE</code> Amazon Lex saves the bot, but doesn't build it. </p> <p>If you don't specify this value, the default value is <code>BUILD</code>.</p>",
            ),
          ),
        ),
        locale: v.pipe(
          v.picklist([
            'de-DE',
            'en-AU',
            'en-GB',
            'en-IN',
            'en-US',
            'es-419',
            'es-ES',
            'es-US',
            'fr-FR',
            'fr-CA',
            'it-IT',
            'ja-JP',
            'ko-KR',
          ]),
          v.description(
            '<p> Specifies the target locale for the bot. Any intent used in the bot must be compatible with the locale of the bot. </p> <p>The default is <code>en-US</code>.</p>',
          ),
        ),
        childDirected: v.pipe(
          v.boolean(),
          v.description(
            '<p>For each Amazon Lex bot created with the Amazon Lex Model Building Service, you must specify whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to the Children\'s Online Privacy Protection Act (COPPA) by specifying <code>true</code> or <code>false</code> in the <code>childDirected</code> field. By specifying <code>true</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. By specifying <code>false</code> in the <code>childDirected</code> field, you confirm that your use of Amazon Lex <b>is not</b> related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA. You may not specify a default value for the <code>childDirected</code> field that does not accurately reflect whether your use of Amazon Lex is related to a website, program, or other application that is directed or targeted, in whole or in part, to children under age 13 and subject to COPPA.</p> <p>If your use of Amazon Lex relates to a website, program, or other application that is directed in whole or in part, to children under age 13, you must obtain any required verifiable parental consent under COPPA. For information regarding the use of Amazon Lex in connection with websites, programs, or other applications that are directed or targeted, in whole or in part, to children under age 13, see the <a href="https://aws.amazon.com/lex/faqs#data-security">Amazon Lex FAQ.</a> </p>',
          ),
        ),
        detectSentiment: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When set to <code>true</code> user utterances are sent to Amazon Comprehend for sentiment analysis. If you don't specify <code>detectSentiment</code>, the default is <code>false</code>.",
            ),
          ),
        ),
        createVersion: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              "When set to <code>true</code> a new numbered version of the bot is created. This is the same as calling the <code>CreateBotVersion</code> operation. If you don't specify <code>createVersion</code>, the default is <code>false</code>.",
            ),
          ),
        ),
        tags: v.optional(
          v.pipe(
            v.pipe(v.array(TagSchema), v.minLength(0), v.maxLength(200)),
            v.description(
              "A list of tags to add to the bot. You can only add tags when you create a bot, you can't use the <code>PutBot</code> operation to update the tags on a bot. To update tags, use the <code>TagResource</code> operation.",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
