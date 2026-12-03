import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const identityHandler = new Hono().post(
  '/identity/verify_id',
  tbValidator(
    'header',
    Type.Object({
      'galaxy-ap-name': Type.Optional(Type.String()),
      'galaxy-ap-password': Type.Optional(Type.String()),
      'galaxy-search-type': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        Address: Type.Optional(
          Type.Object({
            addressLine1: Type.Optional(Type.String()),
            addressLine2: Type.Optional(Type.String()),
          }),
        ),
        Age: Type.Optional(Type.Number()),
        Dob: Type.Optional(Type.String()),
        Email: Type.Optional(Type.String()),
        FirstName: Type.Optional(Type.String()),
        LastName: Type.Optional(Type.String()),
        MiddleName: Type.Optional(Type.String()),
        PhoneNumber: Type.Optional(Type.String()),
      },
      {
        examples: [
          {
            Address: { addressLine1: '', addressLine2: '' },
            Age: 0,
            Dob: '',
            Email: '',
            FirstName: '',
            LastName: '',
            MiddleName: '',
            PhoneNumber: '',
          },
        ],
      },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
