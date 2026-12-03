import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  DetailedProblemSchema,
  DigitalWalletValidationSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  ProblemSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { DigitalWalletsModel } from './model'

export const digitalWallets = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    DetailedProblem: DetailedProblemSchema,
    DigitalWalletValidation: DigitalWalletValidationSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Problem: ProblemSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .post('/digital-wallets/validation', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'DigitalWalletValidation',
    response: { 201: 'DigitalWalletValidation', 401: 'Error', 403: 'Error', 422: 'InvalidError' },
    detail: {
      tags: ['Payment Tokens'],
      summary: 'Validate a digital wallet session',
      description:
        '[FramePay](https://docs.rebilly.com/docs/developer-docs/framepay/)\nis the recommended way to use when validating a digital wallet session.\n',
      operationId: 'PostDigitalWalletValidation',
      security: [{ PublishableApiKey: [] }, { SecretApiKey: [] }, { JWT: [] }],
    },
  })
