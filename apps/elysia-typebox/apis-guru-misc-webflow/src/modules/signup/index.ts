import { Elysia } from 'elysia'
import { EmptySchema, ErrorSchema, PostSignUpSchema, SignUpSchema } from '../../components/schemas'
import { SignupModel } from './model'

export const signup = new Elysia()
  .model({
    Empty: EmptySchema,
    Error: ErrorSchema,
    PostSignUp: PostSignUpSchema,
    SignUp: SignUpSchema,
  })
  .post('/signup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SignupModel.postSignupHeaders,
    body: 'PostSignUp',
    response: {
      200: 'SignUp',
      400: 'Error',
      403: 'Error',
      404: 'Error',
      415: 'Error',
      500: 'Error',
    },
    detail: { tags: [], operationId: 'postSignup' },
  })
  .options('/signup', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Empty',
    response: { 200: 'Empty' },
    detail: { tags: [], operationId: 'optionsSignup' },
  })
