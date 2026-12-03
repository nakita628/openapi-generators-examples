import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ErrorSchema, StaffBaseResponseSchema, StaffFullResponseSchema } from '../components'

export const staffHandler = new Hono()
  .get(
    '/staff',
    describeRoute({
      tags: ['Staff'],
      description: 'Retrival of a single staff',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(StaffFullResponseSchema) } },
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
    '/staff/search',
    describeRoute({
      tags: ['Staff'],
      description: 'Pagination over staff',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(StaffBaseResponseSchema) } },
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
    '/staff/search',
    describeRoute({
      tags: ['Staff'],
      description: 'Searching staff',
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(StaffBaseResponseSchema) } },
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
        name: z.string().meta({ description: 'Staff name' }).exactOptional(),
        birthName: z.string().meta({ description: 'Staff birth name' }).exactOptional(),
        gender: z.string().meta({ description: 'Staff gender' }).exactOptional(),
        dateOfBirthFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the staff was born' })
          .exactOptional(),
        dateOfBirthTo: z.iso
          .date()
          .meta({ description: 'Maximal date the staff was born' })
          .exactOptional(),
        placeOfBirth: z.string().meta({ description: 'Place the staff was born' }).exactOptional(),
        dateOfDeathFrom: z.iso
          .date()
          .meta({ description: 'Minimal date the staff died' })
          .exactOptional(),
        dateOfDeathTo: z.iso
          .date()
          .meta({ description: 'Maximal date the staff died' })
          .exactOptional(),
        placeOfDeath: z.string().meta({ description: 'Place the staff died' }).exactOptional(),
        artDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from art department' })
          .exactOptional(),
        artDirector: z
          .stringbool()
          .meta({ description: 'Whether this person should be an art director' })
          .exactOptional(),
        productionDesigner: z
          .stringbool()
          .meta({ description: 'Whether this person should be a production designer' })
          .exactOptional(),
        cameraAndElectricalDepartment: z
          .stringbool()
          .meta({
            description: 'Whether this person should be from camera and electrical department',
          })
          .exactOptional(),
        cinematographer: z
          .stringbool()
          .meta({ description: 'Whether this person should be a cinematographer' })
          .exactOptional(),
        castingDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from casting department' })
          .exactOptional(),
        costumeDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from costume department' })
          .exactOptional(),
        costumeDesigner: z
          .stringbool()
          .meta({ description: 'Whether this person should be a custume designer' })
          .exactOptional(),
        director: z
          .stringbool()
          .meta({ description: 'Whether this person should be a director' })
          .exactOptional(),
        assistantOrSecondUnitDirector: z
          .stringbool()
          .meta({
            description:
              'Whether this person should be an assistant or secound unit director director',
          })
          .exactOptional(),
        exhibitAndAttractionStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be an exhibit and attraction staff' })
          .exactOptional(),
        filmEditor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a film editor' })
          .exactOptional(),
        linguist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a linguist' })
          .exactOptional(),
        locationStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a location staff' })
          .exactOptional(),
        makeupStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a make-up staff' })
          .exactOptional(),
        musicDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from music department' })
          .exactOptional(),
        composer: z
          .stringbool()
          .meta({ description: 'Whether this person should be a composer' })
          .exactOptional(),
        personalAssistant: z
          .stringbool()
          .meta({ description: 'Whether this person should be a personal assistant' })
          .exactOptional(),
        producer: z
          .stringbool()
          .meta({ description: 'Whether this person should be a producer' })
          .exactOptional(),
        productionAssociate: z
          .stringbool()
          .meta({ description: 'Whether this person should be a production associate' })
          .exactOptional(),
        productionStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a production staff' })
          .exactOptional(),
        publicationStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a publication staff' })
          .exactOptional(),
        scienceConsultant: z
          .stringbool()
          .meta({ description: 'Whether this person should be a science consultant' })
          .exactOptional(),
        soundDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from sound department' })
          .exactOptional(),
        specialAndVisualEffectsStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a special and visual effects staff' })
          .exactOptional(),
        author: z
          .stringbool()
          .meta({ description: 'Whether this person should be an author' })
          .exactOptional(),
        audioAuthor: z
          .stringbool()
          .meta({ description: 'Whether this person should be an audio author' })
          .exactOptional(),
        calendarArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a calendar artist' })
          .exactOptional(),
        comicArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic artist' })
          .exactOptional(),
        comicAuthor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic author' })
          .exactOptional(),
        comicColorArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic color artist' })
          .exactOptional(),
        comicInteriorArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic interior artist' })
          .exactOptional(),
        comicInkArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic ink artist' })
          .exactOptional(),
        comicPencilArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic pencil artist' })
          .exactOptional(),
        comicLetterArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic letter artist' })
          .exactOptional(),
        comicStripArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a comic strip artist' })
          .exactOptional(),
        gameArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a game artist' })
          .exactOptional(),
        gameAuthor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a game author' })
          .exactOptional(),
        novelArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a novel artist' })
          .exactOptional(),
        novelAuthor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a novel author' })
          .exactOptional(),
        referenceArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a reference artist' })
          .exactOptional(),
        referenceAuthor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a reference author' })
          .exactOptional(),
        publicationArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a publication artist' })
          .exactOptional(),
        publicationDesigner: z
          .stringbool()
          .meta({ description: 'Whether this person should be a publication designer' })
          .exactOptional(),
        publicationEditor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a publication editor' })
          .exactOptional(),
        publicityArtist: z
          .stringbool()
          .meta({ description: 'Whether this person should be a publicity artist' })
          .exactOptional(),
        cbsDigitalStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a part of CBS digital staff' })
          .exactOptional(),
        ilmProductionStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a part of ILM production staff' })
          .exactOptional(),
        specialFeaturesStaff: z
          .stringbool()
          .meta({ description: 'Whether this person should be a special features artist' })
          .exactOptional(),
        storyEditor: z
          .stringbool()
          .meta({ description: 'Whether this person should be a story editor' })
          .exactOptional(),
        studioExecutive: z
          .stringbool()
          .meta({ description: 'Whether this person should be a studio executive' })
          .exactOptional(),
        stuntDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from stunt department' })
          .exactOptional(),
        transportationDepartment: z
          .stringbool()
          .meta({ description: 'Whether this person should be from transportation department' })
          .exactOptional(),
        videoGameProductionStaff: z
          .stringbool()
          .meta({ description: 'Whether this person is video game production staff' })
          .exactOptional(),
        writer: z
          .stringbool()
          .meta({ description: 'Whether this person should be a writer' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
