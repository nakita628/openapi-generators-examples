import { t, type UnwrapSchema } from 'elysia'

export const SearchModel = {
  start_motion_search__camera_name__search_motion_postParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
  }),
  get_motion_search_status_endpoint__camera_name__search_motion__job_id__getParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    job_id: t.String({ title: 'Job Id' }),
  }),
  cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_postParams: t.Object({
    camera_name: t.Union([t.String(), t.Null()], { title: 'Camera Name' }),
    job_id: t.String({ title: 'Job Id' }),
  }),
  cancel_motion_search_endpoint__camera_name__search_motion__job_id__cancel_postResponse200:
    t.Unknown(),
} as const

export type SearchModel = { [k in keyof typeof SearchModel]: UnwrapSchema<(typeof SearchModel)[k]> }
