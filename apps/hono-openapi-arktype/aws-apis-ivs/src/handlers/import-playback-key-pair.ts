import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  TagValueSchema,
  AccessDeniedExceptionSchema,
  ValidationExceptionSchema,
  PendingVerificationSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  ImportPlaybackKeyPairResponseSchema,
} from '../components'

export const importPlaybackKeyPairHandler = new Hono().post(
  '/ImportPlaybackKeyPair',
  describeRoute({
    operationId: 'ImportPlaybackKeyPair',
    description:
      'Imports the public portion of a new key pair and returns its <code>arn</code> and <code>fingerprint</code>. The <code>privateKey</code> can then be used to generate viewer authorization tokens, to grant viewers access to private channels. For more information, see <a href="https://docs.aws.amazon.com/ivs/latest/userguide/private-channels.html">Setting Up Private Channels</a> in the <i>Amazon IVS User Guide</i>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ImportPlaybackKeyPairResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'PendingVerification',
        content: { 'application/json': { schema: resolver(PendingVerificationSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '484': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
    },
  }),
  validator(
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
  validator(
    'json',
    type({
      'name?': type('string')
        .and(/^[a-zA-Z0-9-_]*$/)
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
        .describe('Playback-key-pair name. The value does not need to be unique.'),
      publicKeyMaterial: type('string').describe(
        'The public portion of a customer-generated key pair.',
      ),
      'tags?': type({ '[string]': TagValueSchema }).describe(
        'Any tags provided with the request are added to the playback key pair tags. See <a href="https://docs.aws.amazon.com/general/latest/gr/aws_tagging.html">Tagging Amazon Web Services Resources</a> for more information, including restrictions that apply to tags and "Tag naming limits and requirements"; Amazon IVS has no service-specific constraints beyond what is documented there.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
