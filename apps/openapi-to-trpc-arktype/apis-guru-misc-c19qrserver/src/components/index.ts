import { type } from 'arktype'

export const CreateUserResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe("The user's password reset code"),
}).describe("The object that's returned when a user record is created.")

export type CreateUserResponseSchema = typeof CreateUserResponseSchema.infer

export const InvalidTokenSchema = type({ 'message?': 'string' }).describe('Invalid token')

export type InvalidTokenSchema = typeof InvalidTokenSchema.infer

export const KeyFailureSchema = type({ 'message?': 'string' }).describe('Key Failure')

export type KeyFailureSchema = typeof KeyFailureSchema.infer

export const LoginResponseSchema = type({
  'admin?': type('boolean').describe('True if this user is an admin. False otherwise'),
  'login_id?': type('number.integer').describe('The login id for this user'),
  'name?': type('string').describe("This user's name"),
  'read_only?': type('boolean').describe(
    'True if this user has permissions to write to the database. False otherwise',
  ),
  'token?': type('string').describe('The API key that will be used to authenticate the user.'),
}).describe('Payload of successful login')

export type LoginResponseSchema = typeof LoginResponseSchema.infer

export const RequestPasswordResetResponseSchema = type({
  'email?': type('string').describe("The user's email address"),
  'guid?': type('string').describe('The password reset code'),
}).describe('This object contains the password reset code for the user')

export type RequestPasswordResetResponseSchema = typeof RequestPasswordResetResponseSchema.infer

export const SigninSchema = type({
  'dt?': type('number').describe(
    'The original scan time in number of seconds since 1/1/1970 (GMT)',
  ),
  'email?': type('string').describe("The person's email"),
  'id?': type('number.integer').describe('The record id'),
  name: type('string').describe("The person's name"),
  phone: type('string').describe("The person's phone number"),
}).describe('Payload of signin object')

export type SigninSchema = typeof SigninSchema.infer

export const SigninResponseSchema = type({
  'result?': 'number.integer >= 1 & number.integer <= 1',
}).describe('Response when you successfully create a signin record')

export type SigninResponseSchema = typeof SigninResponseSchema.infer

export const UserRecordSchema = type({
  'admin?': type('boolean').describe(
    'If the user has admin privileges then the user will be able to create password reset requests on behalf of other users, and will also be able to view and edit  the data of other users.\n',
  ),
  'email?': type('string').describe("The user's email address"),
  'id?': type('number.integer').describe("The id of the user's record"),
  'name?': type('string').describe("The user's name"),
  'read_only?': type('boolean').describe('Not used in this version of the API. For future use.'),
}).describe('A team member user record')

export type UserRecordSchema = typeof UserRecordSchema.infer
