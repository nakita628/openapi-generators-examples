import { t, type UnwrapSchema } from 'elysia'

export const FacesModel = {
  reclassify_face_faces_reprocess_postBody: t.Object({}, { title: 'Body' }),
  reclassify_face_faces_reprocess_postResponse200: t.Unknown(),
  train_face_faces_train__name__classify_postParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  train_face_faces_train__name__classify_postBody: t.Object({}, { title: 'Body' }),
  create_face_faces__name__create_postParams: t.Object({ old_name: t.String({ title: 'Name' }) }),
  register_face_faces__name__register_postParams: t.Object({
    old_name: t.String({ title: 'Name' }),
  }),
  register_face_faces__name__register_postBody: t.Form(
    { file: t.String({ title: 'File' }) },
    { title: 'Body_register_face_faces__name__register_post' },
  ),
  recognize_face_faces_recognize_postBody: t.Form(
    { file: t.String({ title: 'File' }) },
    { title: 'Body_recognize_face_faces_recognize_post' },
  ),
  reclassify_face_image_faces__name__reclassify_postParams: t.Object({
    old_name: t.String({ title: 'Name' }),
  }),
  reclassify_face_image_faces__name__reclassify_postBody: t.Object({}, { title: 'Body' }),
  deregister_faces_faces__name__delete_postParams: t.Object({
    old_name: t.String({ title: 'Name' }),
  }),
  rename_face_faces__old_name__rename_putParams: t.Object({
    old_name: t.String({ title: 'Old Name' }),
  }),
} as const

export type FacesModel = { [k in keyof typeof FacesModel]: UnwrapSchema<(typeof FacesModel)[k]> }
