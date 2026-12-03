import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionExportimageModel } from './model'

export const actionExportimage = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=ExportImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExportimageModel.GET_ExportImageQuery,
    headers: ActionExportimageModel.GET_ExportImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Exports an Amazon Machine Image (AMI) to a VM file. For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html">Exporting a VM directly from an Amazon Machine Image (AMI)</a> in the <i>VM Import/Export User Guide</i>.',
      operationId: 'GET_ExportImage',
    },
  })
  .post('/#Action=ExportImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExportimageModel.POST_ExportImageQuery,
    headers: ActionExportimageModel.POST_ExportImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Exports an Amazon Machine Image (AMI) to a VM file. For more information, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport_image.html">Exporting a VM directly from an Amazon Machine Image (AMI)</a> in the <i>VM Import/Export User Guide</i>.',
      operationId: 'POST_ExportImage',
    },
  })
