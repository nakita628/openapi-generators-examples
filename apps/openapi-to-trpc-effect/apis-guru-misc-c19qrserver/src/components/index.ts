import { Schema } from 'effect'

export const CreateUserResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  guid: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's password reset code",
      jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
    }),
  ),
}).annotate({ description: "The object that's returned when a user record is created." })

export type CreateUserResponseSchema = Schema.Schema.Type<typeof CreateUserResponseSchema>

export const InvalidTokenSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Login Failed'] })),
}).annotate({ description: 'Invalid token' })

export type InvalidTokenSchema = Schema.Schema.Type<typeof InvalidTokenSchema>

export const KeyFailureSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Key Failures'] })),
}).annotate({ description: 'Key Failure' })

export type KeyFailureSchema = Schema.Schema.Type<typeof KeyFailureSchema>

export const LoginResponseSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this user is an admin. False otherwise',
      jsonSchemaExamples: [false],
    }),
  ),
  login_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The login id for this user',
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: "This user's name",
      jsonSchemaExamples: ['Firstname Lastname'],
    }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'True if this user has permissions to write to the database. False otherwise',
      jsonSchemaExamples: [false],
    }),
  ),
  token: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The API key that will be used to authenticate the user.',
      jsonSchemaExamples: ['dc19b0b2-c0e3-821b-821a-d49e8c428479'],
    }),
  ),
}).annotate({ description: 'Payload of successful login' })

export type LoginResponseSchema = Schema.Schema.Type<typeof LoginResponseSchema>

export const RequestPasswordResetResponseSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  guid: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The password reset code',
      jsonSchemaExamples: ['d5e53b3a-ffc1-4436-b085-04aaed5ec861'],
    }),
  ),
}).annotate({ description: 'This object contains the password reset code for the user' })

export type RequestPasswordResetResponseSchema = Schema.Schema.Type<
  typeof RequestPasswordResetResponseSchema
>

export const SigninSchema = Schema.Struct({
  dt: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original scan time in number of seconds since 1/1/1970 (GMT)',
      jsonSchemaExamples: [1593409124.23],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The person's email",
      jsonSchemaExamples: ['jqp@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The record id',
      jsonSchemaExamples: [125],
    }),
  ),
  name: Schema.String.annotate({
    description: "The person's name",
    jsonSchemaExamples: ['John Q. Public'],
  }),
  phone: Schema.String.annotate({
    description: "The person's phone number",
    jsonSchemaExamples: ['(111)222-3333'],
  }),
}).annotate({ description: 'Payload of signin object' })

export type SigninSchema = Schema.Schema.Type<typeof SigninSchema>

export const SigninResponseSchema = Schema.Struct({
  result: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1),
    ).annotate({ jsonSchemaExamples: [1] }),
  ),
}).annotate({ description: 'Response when you successfully create a signin record' })

export type SigninResponseSchema = Schema.Schema.Type<typeof SigninResponseSchema>

export const UserRecordSchema = Schema.Struct({
  admin: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
      jsonSchemaExamples: [true],
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({
      description: "The user's email address",
      jsonSchemaExamples: ['user@example.com'],
    }),
  ),
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "The id of the user's record",
      jsonSchemaExamples: [1],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "The user's name", jsonSchemaExamples: ['John Doe'] }),
  ),
  read_only: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Not used in this version of the API. For future use.',
      jsonSchemaExamples: [false],
    }),
  ),
}).annotate({ description: 'A team member user record' })

export type UserRecordSchema = Schema.Schema.Type<typeof UserRecordSchema>
