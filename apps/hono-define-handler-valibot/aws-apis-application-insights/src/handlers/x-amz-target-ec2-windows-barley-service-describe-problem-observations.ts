import { Hono } from 'hono'
import { postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsHandler } from '../routes'

export const xAmzTargetEc2WindowsBarleyServiceDescribeProblemObservationsHandler = new Hono().post(
  '/#X-Amz-Target=EC2WindowsBarleyService.DescribeProblemObservations',
  postXAmzTargetEC2WindowsBarleyServiceDescribeProblemObservationsHandler(
    async (c, { header, json }) => { throw new Error('Not implemented') },
  ),
)
