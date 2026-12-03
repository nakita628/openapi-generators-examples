import { Elysia } from 'elysia'
import { xAmzTargetDynamodbstreams20120810Describestream } from './modules/xAmzTargetDynamodbstreams20120810Describestream'
import { xAmzTargetDynamodbstreams20120810Getrecords } from './modules/xAmzTargetDynamodbstreams20120810Getrecords'
import { xAmzTargetDynamodbstreams20120810Getsharditerator } from './modules/xAmzTargetDynamodbstreams20120810Getsharditerator'
import { xAmzTargetDynamodbstreams20120810Liststreams } from './modules/xAmzTargetDynamodbstreams20120810Liststreams'

export const app = new Elysia()
  .use(xAmzTargetDynamodbstreams20120810Describestream)
  .use(xAmzTargetDynamodbstreams20120810Getrecords)
  .use(xAmzTargetDynamodbstreams20120810Getsharditerator)
  .use(xAmzTargetDynamodbstreams20120810Liststreams)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
