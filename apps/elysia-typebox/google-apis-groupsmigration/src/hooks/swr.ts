import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getGroupsKey() {
  return ['groups'] as const
}

export function getPostGroupsV1GroupsGroupIdArchiveKey() {
  return ['groups', '/groups/v1/groups/{groupId}/archive', 'POST'] as const
}

export function usePostGroupsV1GroupsGroupIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.groups.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGroupsV1GroupsGroupIdArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[0]
        options?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[0]
            options?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.groups.v1
          .groups(params)
          .archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
