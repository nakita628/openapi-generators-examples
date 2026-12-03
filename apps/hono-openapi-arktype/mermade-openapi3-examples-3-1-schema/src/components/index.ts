import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ModelSchema = type({
  'one?': type('number.integer | string').describe('type array'),
  'two?': type('null').describe("type 'null'"),
  'three?': type('string | null').describe("type array including 'null'"),
  'four?': type('unknown[]').describe('array with no items'),
  'five?': type('string').describe('singular example'),
  'six?': type('unknown').describe('exclusiveMinimum true'),
  'seven?': type('unknown').describe('exclusiveMinimum false'),
  'eight?': type('unknown').describe('exclusiveMaximum true'),
  'nine?': type('unknown').describe('exclusiveMaximum false'),
  'ten?': type('string | null').describe('nullable string'),
  'eleven?': type('string | null').describe('x-nullable string'),
  'twelve?': type('unknown').describe('file/binary'),
}).configure({ ref: 'model' })

export type Model = typeof ModelSchema.infer
