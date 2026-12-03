import { Elysia, t } from 'elysia'
import {
  DiskImageFormatSchema,
  ImportManifestUrlSchema,
  LongSchema,
} from '../../components/schemas'
import { ActionImportvolumeModel } from './model'

export const actionImportvolume = new Elysia()
  .model({
    DiskImageFormat: DiskImageFormatSchema,
    ImportManifestUrl: ImportManifestUrlSchema,
    Long: LongSchema,
  })
  .get('/#Action=ImportVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportvolumeModel.GET_ImportVolumeQuery,
    headers: ActionImportvolumeModel.GET_ImportVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an import volume task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead. To import a disk to a snapshot, use <a>ImportSnapshot</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#importing-your-volumes-into-amazon-ebs">Importing Disks to Amazon EBS</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'GET_ImportVolume',
    },
  })
  .post('/#Action=ImportVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionImportvolumeModel.POST_ImportVolumeQuery,
    headers: ActionImportvolumeModel.POST_ImportVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Creates an import volume task using metadata from the specified disk image.</p> <p>This API action supports only single-volume VMs. To import multi-volume VMs, use <a>ImportImage</a> instead. To import a disk to a snapshot, use <a>ImportSnapshot</a> instead.</p> <p>This API action is not supported by the Command Line Interface (CLI). For information about using the Amazon EC2 CLI, which is deprecated, see <a href="https://awsdocs.s3.amazonaws.com/EC2/ec2-clt.pdf#importing-your-volumes-into-amazon-ebs">Importing Disks to Amazon EBS</a> in the <i>Amazon EC2 CLI Reference</i> PDF file.</p> <p>For information about the import manifest referenced by this API action, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/APIReference/manifest.html">VM Import Manifest</a>.</p>',
      operationId: 'POST_ImportVolume',
    },
  })
