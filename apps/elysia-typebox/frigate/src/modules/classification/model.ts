import { t, type UnwrapSchema } from 'elysia'

export const ClassificationModel = {
  get_classification_dataset_classification__name__dataset_getParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  get_classification_dataset_classification__name__dataset_getResponse200: t.Unknown(),
  get_custom_attributes_classification_attributes_getQuery: t.Object({
    object_type: t.Optional(t.String({ title: 'Object Type' })),
    group_by_model: t.Optional(t.Boolean({ title: 'Group By Model', default: false })),
  }),
  get_custom_attributes_classification_attributes_getResponse200: t.Unknown(),
  get_classification_images_classification__name__train_getParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  get_classification_images_classification__name__train_getResponse200: t.Unknown(),
  train_configured_model_classification__name__train_postParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  delete_classification_dataset_images_classification__name__dataset__category__delete_postParams:
    t.Object({ name: t.String({ title: 'Name' }), old_category: t.String({ title: 'Category' }) }),
  delete_classification_dataset_images_classification__name__dataset__category__delete_postBody:
    t.Object({}, { title: 'Body' }),
  reclassify_classification_image_classification__name__dataset__category__reclassify_postParams:
    t.Object({ name: t.String({ title: 'Name' }), old_category: t.String({ title: 'Category' }) }),
  reclassify_classification_image_classification__name__dataset__category__reclassify_postBody:
    t.Object({}, { title: 'Body' }),
  rename_classification_category_classification__name__dataset__old_category__rename_putParams:
    t.Object({
      name: t.String({ title: 'Name' }),
      old_category: t.String({ title: 'Old Category' }),
    }),
  rename_classification_category_classification__name__dataset__old_category__rename_putBody:
    t.Object({}, { title: 'Body' }),
  categorize_classification_image_classification__name__dataset_categorize_postParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  categorize_classification_image_classification__name__dataset_categorize_postBody: t.Object(
    {},
    { title: 'Body' },
  ),
  create_classification_category_classification__name__dataset__category__create_postParams:
    t.Object({ name: t.String({ title: 'Name' }), old_category: t.String({ title: 'Category' }) }),
  delete_classification_train_images_classification__name__train_delete_postParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
  delete_classification_train_images_classification__name__train_delete_postBody: t.Object(
    {},
    { title: 'Body' },
  ),
  delete_classification_model_classification__name__deleteParams: t.Object({
    name: t.String({ title: 'Name' }),
  }),
} as const

export type ClassificationModel = {
  [k in keyof typeof ClassificationModel]: UnwrapSchema<(typeof ClassificationModel)[k]>
}
