import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  NoSuchEntityExceptionSchema,
  LimitExceededExceptionSchema,
  UnrecognizedPublicKeyEncodingExceptionSchema,
  UploadSSHPublicKeyResponseSchema,
  InvalidPublicKeyExceptionSchema,
  DuplicateSSHPublicKeyExceptionSchema,
} from '../components'

export const actionUploadSshPublicKeyHandler = new Hono()
  .get(
    '/#Action=UploadSSHPublicKey',
    describeRoute({
      operationId: 'GET_UploadSSHPublicKey',
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UploadSSHPublicKeyResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: { 'text/xml': { schema: resolver(InvalidPublicKeyExceptionSchema) } },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: { 'text/xml': { schema: resolver(DuplicateSSHPublicKeyExceptionSchema) } },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': { schema: resolver(UnrecognizedPublicKeyEncodingExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        UserName: z
          .string()
          .regex(/[\w+=,.@-]+/)
          .min(1)
          .max(64),
        SSHPublicKeyBody: z
          .string()
          .regex(/[\u0009\u000A\u000D\u0020-\u00FF]+/)
          .min(1)
          .max(16384),
        Action: z.literal('UploadSSHPublicKey'),
        Version: z.literal('2010-05-08'),
      }),
    ),
    validator(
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
  .post(
    '/#Action=UploadSSHPublicKey',
    describeRoute({
      operationId: 'POST_UploadSSHPublicKey',
      description:
        '<p>Uploads an SSH public key and associates it with the specified IAM user.</p> <p>The SSH public key uploaded by this operation can be used only for authenticating the associated IAM user to an CodeCommit repository. For more information about using SSH keys to authenticate to an CodeCommit repository, see <a href="https://docs.aws.amazon.com/codecommit/latest/userguide/setting-up-credentials-ssh.html">Set up CodeCommit for SSH connections</a> in the <i>CodeCommit User Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(UploadSSHPublicKeyResponseSchema) } },
        },
        '480': {
          description: 'LimitExceededException',
          content: { 'text/xml': { schema: resolver(LimitExceededExceptionSchema) } },
        },
        '481': {
          description: 'NoSuchEntityException',
          content: { 'text/xml': { schema: resolver(NoSuchEntityExceptionSchema) } },
        },
        '482': {
          description: 'InvalidPublicKeyException',
          content: { 'text/xml': { schema: resolver(InvalidPublicKeyExceptionSchema) } },
        },
        '483': {
          description: 'DuplicateSSHPublicKeyException',
          content: { 'text/xml': { schema: resolver(DuplicateSSHPublicKeyExceptionSchema) } },
        },
        '484': {
          description: 'UnrecognizedPublicKeyEncodingException',
          content: {
            'text/xml': { schema: resolver(UnrecognizedPublicKeyEncodingExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('UploadSSHPublicKey'), Version: z.literal('2010-05-08') }),
    ),
    validator(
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
