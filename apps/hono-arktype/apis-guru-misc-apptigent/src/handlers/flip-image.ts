import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const flipImageHandler = new Hono().post(
  '/FlipImage',
  sValidator(
    'form',
    type({
      file: type('File').describe('Source image file'),
      orientation: type("'Horizontal' | 'Vertical'").describe('Horizontal or Vertical'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
