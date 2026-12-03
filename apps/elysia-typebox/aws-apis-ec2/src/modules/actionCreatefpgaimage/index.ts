import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionCreatefpgaimageModel } from './model'

export const actionCreatefpgaimage = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=CreateFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatefpgaimageModel.GET_CreateFpgaImageQuery,
    headers: ActionCreatefpgaimageModel.GET_CreateFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP).</p> <p>The create operation is asynchronous. To verify that the AFI is ready for use, check the output logs.</p> <p>An AFI contains the FPGA bitstream that is ready to download to an FPGA. You can securely deploy an AFI on multiple FPGA-accelerated instances. For more information, see the <a href="https://github.com/aws/aws-fpga/">Amazon Web Services FPGA Hardware Development Kit</a>.</p>',
      operationId: 'GET_CreateFpgaImage',
    },
  })
  .post('/#Action=CreateFpgaImage', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatefpgaimageModel.POST_CreateFpgaImageQuery,
    headers: ActionCreatefpgaimageModel.POST_CreateFpgaImageHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an Amazon FPGA Image (AFI) from the specified design checkpoint (DCP).</p> <p>The create operation is asynchronous. To verify that the AFI is ready for use, check the output logs.</p> <p>An AFI contains the FPGA bitstream that is ready to download to an FPGA. You can securely deploy an AFI on multiple FPGA-accelerated instances. For more information, see the <a href="https://github.com/aws/aws-fpga/">Amazon Web Services FPGA Hardware Development Kit</a>.</p>',
      operationId: 'POST_CreateFpgaImage',
    },
  })
