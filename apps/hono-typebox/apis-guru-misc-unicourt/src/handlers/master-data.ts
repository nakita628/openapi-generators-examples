import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const masterDataHandler = new Hono()
  .get(
    '/masterData/areaOfLaw',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/areaOfLaw/:areaOfLawId',
    tbValidator(
      'param',
      Type.Object({ areaOfLawId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyRepresentationType/:attorneyRepresentationTypeId',
    tbValidator(
      'param',
      Type.Object({ attorneyRepresentationTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/attorneyType/:attorneyTypeId',
    tbValidator(
      'param',
      Type.Object({ attorneyTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseClass/:caseClassId',
    tbValidator(
      'param',
      Type.Object({ caseClassId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseRelationshipType/:caseRelationshipTypeId',
    tbValidator(
      'param',
      Type.Object({ caseRelationshipTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatus/:caseStatusId',
    tbValidator(
      'param',
      Type.Object({ caseStatusId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseStatusGroup/:caseStatusGroupId',
    tbValidator(
      'param',
      Type.Object({ caseStatusGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseType/:caseTypeId',
    tbValidator(
      'param',
      Type.Object({ caseTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/caseTypeGroup/:caseTypeGroupId',
    tbValidator(
      'param',
      Type.Object({ caseTypeGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfAction/:causeOfActionId',
    tbValidator(
      'param',
      Type.Object({ causeOfActionId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionAdditionalData/:causeOfActionAdditionalDataId',
    tbValidator(
      'param',
      Type.Object({ causeOfActionAdditionalDataId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/causeOfActionGroup/:causeOfActionGroupId',
    tbValidator(
      'param',
      Type.Object({ causeOfActionGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/charge/:chargeId',
    tbValidator('param', Type.Object({ chargeId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeAdditionalData/:chargeAdditionalDataId',
    tbValidator(
      'param',
      Type.Object({ chargeAdditionalDataId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeDegree/:chargeDegreeId',
    tbValidator(
      'param',
      Type.Object({ chargeDegreeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeGroup/:chargeGroupId',
    tbValidator(
      'param',
      Type.Object({ chargeGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/chargeSeverity/:chargeSeverityId',
    tbValidator(
      'param',
      Type.Object({ chargeSeverityId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId',
    tbValidator('param', Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/appealCourts',
    tbValidator('param', Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/courtLocations',
    tbValidator('param', Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/court/:courtId/jurisdictionGeo',
    tbValidator('param', Type.Object({ courtId: Type.String({ minLength: 18, maxLength: 18 }) })),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('state', { examples: ['state'], default: 'state' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId',
    tbValidator(
      'param',
      Type.Object({ courtLocationId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtLocation/:courtLocationId/courts',
    tbValidator(
      'param',
      Type.Object({ courtLocationId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtServiceStatus/:courtServiceStatusId',
    tbValidator(
      'param',
      Type.Object({ courtServiceStatusId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtSystem/:courtSystemId',
    tbValidator(
      'param',
      Type.Object({ courtSystemId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/courtType/:courtTypeId',
    tbValidator(
      'param',
      Type.Object({ courtTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/judgeType/:judgeTypeId',
    tbValidator(
      'param',
      Type.Object({ judgeTypeId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('state', { examples: ['state'], default: 'state' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId',
    tbValidator(
      'param',
      Type.Object({ jurisdictionGeoId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/jurisdictionGeo/:jurisdictionGeoId/courts',
    tbValidator(
      'param',
      Type.Object({ jurisdictionGeoId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRole/:partyRoleId',
    tbValidator(
      'param',
      Type.Object({ partyRoleId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup',
    tbValidator(
      'query',
      Type.Object({
        q: Type.Optional(Type.String({ minLength: 3, maxLength: 2000 })),
        pageNumber: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(Type.Literal('name', { examples: ['name'], default: 'name' })),
        order: Type.Optional(
          Type.Union([Type.Literal('asc'), Type.Literal('desc')], {
            examples: ['asc'],
            default: 'asc',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/masterData/partyRoleGroup/:partyRoleGroupId',
    tbValidator(
      'param',
      Type.Object({ partyRoleGroupId: Type.String({ minLength: 18, maxLength: 18 }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
