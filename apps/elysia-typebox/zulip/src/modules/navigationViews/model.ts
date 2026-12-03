import { t, type UnwrapSchema } from 'elysia'
import {
  CodedErrorSchema,
  JsonSuccessBaseSchema,
  NavigationViewSchema,
} from '../../components/schemas'

export const NavigationViewsModel = {
  getNavigationViewsResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      {
        result: t.Optional(t.Unknown()),
        msg: t.Optional(t.Unknown()),
        navigation_views: t.Optional(
          t.Array(NavigationViewSchema, {
            description: "An array of dictionaries containing the user's navigation views.\n",
          }),
        ),
      },
      {
        additionalProperties: false,
        example: {
          result: 'success',
          msg: '',
          navigation_views: [
            { fragment: 'narrow/is/alerted', is_pinned: false, name: 'Alert Words' },
          ],
        },
      },
    ),
  ]),
  addNavigationViewBody: t.Object(
    {
      fragment: t.String({
        example: 'narrow/is/alerted',
        description:
          'A unique identifier for the view, used to determine navigation\nbehavior when clicked.\n\nClients should use this value to navigate to the corresponding URL hash.\n',
      }),
      is_pinned: t.BooleanString({
        example: true,
        description:
          'Determines whether the view appears directly in the sidebar or\nis hidden in the "More Views" menu.\n\n- `true` - Pinned and visible in the sidebar.\n- `false` - Hidden and accessible via the "More Views" menu.\n',
      }),
      name: t.Optional(
        t.Union([
          t.String({
            example: 'Alert Words',
            description:
              'The user-facing name for custom navigation views. Omit this\nfield for built-in views.\n',
          }),
          t.Null(),
        ]),
      ),
    },
    {
      additionalProperties: false,
      description:
        "Represents a user's personal configuration for a specific\nnavigation view (displayed most visibly at the top of the web\napplication's left sidebar).\n\nNavigation views can be either an override to the default\nbehavior of a built-in view, or a custom view.\n\n**Changes**: New in Zulip 11.0 (feature level 390).\n",
    },
  ),
  addNavigationViewResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      { result: t.Optional(t.Unknown()), msg: t.Optional(t.Unknown()) },
      { additionalProperties: false, example: { result: 'success', msg: '' } },
    ),
  ]),
  removeNavigationViewParams: t.Object({ fragment: t.String() }),
  removeNavigationViewResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
  editNavigationViewParams: t.Object({ fragment: t.String() }),
  editNavigationViewBody: t.Union([t.Unknown(), t.Unknown()]),
  editNavigationViewResponse200: t.Intersect([
    JsonSuccessBaseSchema,
    t.Object(
      { result: t.Optional(t.Unknown()), msg: t.Optional(t.Unknown()) },
      { additionalProperties: false, example: { result: 'success', msg: '' } },
    ),
  ]),
  editNavigationViewResponse400: t.Intersect([CodedErrorSchema, t.Unknown()], {
    description: 'A typical failed JSON response for invalid parameters.\n',
  }),
  editNavigationViewResponse404: t.Intersect([CodedErrorSchema, t.Unknown()]),
} as const

export type NavigationViewsModel = {
  [k in keyof typeof NavigationViewsModel]: UnwrapSchema<(typeof NavigationViewsModel)[k]>
}
