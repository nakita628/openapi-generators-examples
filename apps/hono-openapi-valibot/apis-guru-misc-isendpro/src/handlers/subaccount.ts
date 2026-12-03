import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import {
  ErreurSchema,
  SubaccountAddRequestSchema,
  SubaccountAddResponseSchema,
  SubaccountRequestSchema,
  SubaccountResponseSchema,
} from '../components'

export const subaccountHandler = new Hono()
  .put(
    '/subaccount',
    describeRoute({
      description: 'Edit a subaccount',
      operationId: 'subaccountEdit',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SubaccountResponseSchema) } },
          description: 'Reponse OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErreurSchema) } },
          description: 'Dysfonctionnement',
        },
      },
      summary: 'Edit a subaccount',
      tags: ['edit subaccount'],
    }),
    validator('json', SubaccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subaccount',
    describeRoute({
      description: 'Ajoute un sous compte',
      operationId: 'subaccountAdd',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubaccountAddResponseSchema) },
            exemple1: {
              examples: {
                response: {
                  value: {
                    etat: {
                      etat: {
                        code: 230,
                        subAccountId: 20150,
                        subAccountKeyId: 'a9bc68fe78',
                        subAccountLogin: 'marion.peltier.agence06',
                        tel: 'Le sous compte a ete ajoute',
                      },
                    },
                  },
                },
              },
            },
          },
          description: 'Reponse OK',
        },
        '400': {
          content: { 'application/json': { schema: resolver(ErreurSchema) } },
          description: 'Dysfonctionnement',
        },
      },
      summary: 'Ajoute un sous compte',
      tags: ['add subaccount'],
    }),
    validator('json', SubaccountAddRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
