import { injectMutation, mutationOptions } from '@tanstack/angular-query'
import type { CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getXAmzTargetQLDBSessionSendCommandKey() {
  return ['#X-Amz-Target=QLDBSession.SendCommand'] as const
}

export function getPostXAmzTargetQLDBSessionSendCommandMutationKey() {
  return [
    '#X-Amz-Target=QLDBSession.SendCommand',
    '/#X-Amz-Target=QLDBSession.SendCommand',
    'POST',
  ] as const
}

export function getPostXAmzTargetQLDBSessionSendCommandMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetQLDBSessionSendCommandMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=QLDBSession.SendCommand'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostXAmzTargetQLDBSessionSendCommand<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>[0]
          options: Parameters<(typeof client)['#X-Amz-Target=QLDBSession.SendCommand']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetQLDBSessionSendCommandMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
