import { Elysia, t } from 'elysia'
import { ActionDetachvolumeModel } from './model'

export const actionDetachvolume = new Elysia()
  .get('/#Action=DetachVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachvolumeModel.GET_DetachVolumeQuery,
    headers: ActionDetachvolumeModel.GET_DetachVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device within your operating system before detaching the volume. Failure to do so can result in the volume becoming stuck in the <code>busy</code> state while detaching. If this happens, detachment can be delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or all three. If an EBS volume is the root device of an instance, it can\'t be detached while the instance is running. To detach the root volume, stop the instance first.</p> <p>When a volume with an Amazon Web Services Marketplace product code is detached from an instance, the product code is no longer associated with the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-detaching-volume.html">Detach an Amazon EBS volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_DetachVolume',
    },
  })
  .post('/#Action=DetachVolume', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDetachvolumeModel.POST_DetachVolumeQuery,
    headers: ActionDetachvolumeModel.POST_DetachVolumeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Detaches an EBS volume from an instance. Make sure to unmount any file systems on the device within your operating system before detaching the volume. Failure to do so can result in the volume becoming stuck in the <code>busy</code> state while detaching. If this happens, detachment can be delayed indefinitely until you unmount the volume, force detachment, reboot the instance, or all three. If an EBS volume is the root device of an instance, it can\'t be detached while the instance is running. To detach the root volume, stop the instance first.</p> <p>When a volume with an Amazon Web Services Marketplace product code is detached from an instance, the product code is no longer associated with the instance.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-detaching-volume.html">Detach an Amazon EBS volume</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_DetachVolume',
    },
  })
