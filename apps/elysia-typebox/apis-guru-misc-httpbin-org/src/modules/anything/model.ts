import { t, type UnwrapSchema } from 'elysia'

export const AnythingModel = {
  getAnythingByAnythingParams: t.Object({ anything: t.String() }),
  putAnythingByAnythingParams: t.Object({ anything: t.String() }),
  postAnythingByAnythingParams: t.Object({ anything: t.String() }),
  deleteAnythingByAnythingParams: t.Object({ anything: t.String() }),
  patchAnythingByAnythingParams: t.Object({ anything: t.String() }),
} as const

export type AnythingModel = {
  [k in keyof typeof AnythingModel]: UnwrapSchema<(typeof AnythingModel)[k]>
}
