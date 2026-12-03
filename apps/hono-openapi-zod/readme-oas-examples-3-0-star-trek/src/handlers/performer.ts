import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ErrorSchema,
  PerformerBaseResponseSchema,
  PerformerFullResponseSchema,
} from '../components'

export const performerHandler = new Hono()
  .get(
    '/performer',
    describeRoute({
      tags: ['Performer'],
      description: 'Retrival of a single performer',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PerformerFullResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('query', z.object({ uid: z.string(), apiKey: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/performer/search',
    describeRoute({
      tags: ['Performer'],
      description: 'Pagination over performers',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PerformerBaseResponseSchema) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/performer/search',
    describeRoute({
      tags: ['Performer'],
      description: 'Searching performers',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(PerformerBaseResponseSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        sort: z.string().exactOptional(),
        apiKey: z.string().exactOptional(),
      }),
    ),
    validator(
      'form',
      z.object({
        name: z.string().meta({ description: 'Performer name' }).exactOptional(),
        birthName: z.string().meta({ description: 'Performer birth name' }).exactOptional(),
        gender: z.string().meta({ description: 'Performer gender' }).exactOptional(),
        dateOfBirthFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the performer was born' })
          .exactOptional(),
        dateOfBirthTo: z.iso
          .date()
          .meta({ description: 'Maximal date the performer was born' })
          .exactOptional(),
        placeOfBirth: z
          .string()
          .meta({ description: 'Place the performer was born' })
          .exactOptional(),
        dateOfDeathFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the performer died' })
          .exactOptional(),
        dateOfDeathTo: z.iso
          .date()
          .meta({ description: 'Maximal date the performer died' })
          .exactOptional(),
        placeOfDeath: z.string().meta({ description: 'Place the performer died' }).exactOptional(),
        animalPerformer: z
          .stringbool()
          .meta({ description: 'Whether it should be an animal performer' })
          .exactOptional(),
        disPerformer: z
          .stringbool()
          .meta({
            description: 'Whether it should be a performer that appeared in Star Trek: Discovery',
          })
          .exactOptional(),
        ds9Performer: z
          .stringbool()
          .meta({
            description:
              'Whether it should be a performer that appeared in Star Trek: Deep Space Nine',
          })
          .exactOptional(),
        entPerformer: z
          .stringbool()
          .meta({
            description: 'Whether it should be a performer that appeared in Star Trek: Enterprise',
          })
          .exactOptional(),
        filmPerformer: z
          .stringbool()
          .meta({
            description: 'Whether it should be a performer that appeared in a Star Trek movie',
          })
          .exactOptional(),
        standInPerformer: z
          .stringbool()
          .meta({ description: 'Whether it should be a stand-in performer' })
          .exactOptional(),
        stuntPerformer: z
          .stringbool()
          .meta({ description: 'Whether it should be a stunt performer' })
          .exactOptional(),
        tasPerformer: z
          .stringbool()
          .meta({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Animated Series',
          })
          .exactOptional(),
        tngPerformer: z
          .stringbool()
          .meta({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Next Generation',
          })
          .exactOptional(),
        tosPerformer: z
          .stringbool()
          .meta({
            description:
              'Whether it should be a performer that appeared in Star Trek: The Original Series',
          })
          .exactOptional(),
        videoGamePerformer: z
          .stringbool()
          .meta({ description: 'Whether it should be a video game performer' })
          .exactOptional(),
        voicePerformer: z
          .stringbool()
          .meta({ description: 'Whether it should be a voice performer' })
          .exactOptional(),
        voyPerformer: z
          .stringbool()
          .meta({
            description: 'Whether it should be a performer that appeared in Star Trek: Voyager',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
