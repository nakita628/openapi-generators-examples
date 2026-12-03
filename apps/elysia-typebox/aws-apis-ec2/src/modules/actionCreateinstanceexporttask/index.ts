import { Elysia, t } from 'elysia'
import {
  ContainerFormatSchema,
  DiskImageFormatSchema,
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreateinstanceexporttaskModel } from './model'

export const actionCreateinstanceexporttask = new Elysia()
  .model({
    ContainerFormat: ContainerFormatSchema,
    DiskImageFormat: DiskImageFormatSchema,
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateInstanceExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinstanceexporttaskModel.GET_CreateInstanceExportTaskQuery,
    headers: ActionCreateinstanceexporttaskModel.GET_CreateInstanceExportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Exports a running or stopped instance to an Amazon S3 bucket.</p> <p>For information about the supported operating systems, image formats, and known limitations for the types of instances you can export, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html">Exporting an instance as a VM Using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      operationId: 'GET_CreateInstanceExportTask',
    },
  })
  .post('/#Action=CreateInstanceExportTask', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateinstanceexporttaskModel.POST_CreateInstanceExportTaskQuery,
    headers: ActionCreateinstanceexporttaskModel.POST_CreateInstanceExportTaskHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Exports a running or stopped instance to an Amazon S3 bucket.</p> <p>For information about the supported operating systems, image formats, and known limitations for the types of instances you can export, see <a href="https://docs.aws.amazon.com/vm-import/latest/userguide/vmexport.html">Exporting an instance as a VM Using VM Import/Export</a> in the <i>VM Import/Export User Guide</i>.</p>',
      operationId: 'POST_CreateInstanceExportTask',
    },
  })
